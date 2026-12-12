import asyncio
import html
import logging
import os
import re
import uuid
from contextlib import suppress
from datetime import datetime, timedelta, timezone
from pathlib import Path

from dotenv import load_dotenv
from fastapi import FastAPI, APIRouter, HTTPException, Query
from pydantic import BaseModel, ConfigDict, Field, field_validator
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo import ASCENDING, DESCENDING, IndexModel

from emailer import send_email

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

CONTACT_EMAIL = (os.environ.get("CONTACT_EMAIL") or "").strip()
EMAIL_RE = re.compile(r"^[^@\s]+@[^@\s]+\.[^@\s]+$")

INDEXES: dict[str, list[IndexModel]] = {
    "status_checks": [
        IndexModel([("id", ASCENDING)], name="id", unique=True),
        IndexModel([("timestamp", DESCENDING)], name="timestamp_desc"),
    ],
    "contact_messages": [
        IndexModel([("email", ASCENDING), ("created_at", DESCENDING)], name="email_created_at"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:  # one at a time so a bad spec skips only itself
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:  # never block boot on an index; the log line names what to fix
                logging.getLogger(__name__).error("ensure_indexes(%s.%s): %s", collection, model.document["name"], exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")


class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str = Field(min_length=2, max_length=120)
    email: str = Field(min_length=5, max_length=180)
    opportunity: str = Field(default="Autre échange", max_length=60)
    message: str = Field(min_length=10, max_length=5000)
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    @field_validator("email")
    @classmethod
    def valid_email(cls, v: str) -> str:
        v = v.strip().lower()
        if not EMAIL_RE.match(v):
            raise ValueError("Adresse e-mail invalide")
        return v

    @field_validator("opportunity")
    @classmethod
    def clean_opportunity(cls, v: str) -> str:
        return v.strip()[:60] or "Autre échange"


@api_router.get("/")
async def root():
    return {"message": "Hello World"}


@api_router.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "ok", "db": True}
    except Exception:
        return {"status": "ok", "db": False}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_dict = input.model_dump()
    status_obj = StatusCheck(**status_dict)

    doc = status_obj.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()

    _ = await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=list[StatusCheck])
async def get_status_checks(limit: int = Query(20, ge=1, le=100)):
    status_checks = await db.status_checks.find({}, {"_id": 0}).sort("timestamp", -1).limit(limit).to_list(limit)

    for check in status_checks:
        if isinstance(check["timestamp"], str):
            check["timestamp"] = datetime.fromisoformat(check["timestamp"])

    return status_checks


def _contact_alert_html(m: ContactMessage) -> str:
    esc = html.escape
    return (
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
        'style="background:#FAF6EF;padding:24px;font-family:Arial,sans-serif"><tr><td>'
        '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" '
        'style="background:#FFFDF9;border:1px solid #E8DEC8;border-radius:12px;padding:24px">'
        f'<tr><td style="color:#4A0E17;font-size:18px;font-weight:bold;padding-bottom:12px">'
        f"Nouveau message — portfolio de Clément Faillet-Turon</td></tr>"
        f'<tr><td style="color:#524348;font-size:14px;padding:4px 0"><strong style="color:#1A1215">Nom :</strong> {esc(m.name)}</td></tr>'
        f'<tr><td style="color:#524348;font-size:14px;padding:4px 0"><strong style="color:#1A1215">E-mail :</strong> {esc(m.email)}</td></tr>'
        f'<tr><td style="color:#524348;font-size:14px;padding:4px 0"><strong style="color:#1A1215">Objet :</strong> {esc(m.opportunity)}</td></tr>'
        f'<tr><td style="color:#524348;font-size:14px;line-height:1.6;padding-top:12px">{esc(m.message).replace(chr(10), "<br>")}</td></tr>'
        "</table>"
        '<p style="font-size:12px;color:#888;padding-top:16px">Envoyé par le portfolio de Clément Faillet-Turon. '
        "Nous ne vous demanderons jamais vos mots de passe ou vos coordonnées bancaires.</p>"
        "</td></tr></table>"
    )


@api_router.post("/contact")
async def create_contact_message(input: ContactMessage):
    one_min_ago = (datetime.now(timezone.utc) - timedelta(seconds=60)).isoformat()
    recent = await db.contact_messages.find_one({"email": input.email, "created_at": {"$gte": one_min_ago}})
    if recent:
        raise HTTPException(429, "Un message vient d'être envoyé avec cet e-mail. Merci de patienter une minute.")

    doc = input.model_dump()
    await db.contact_messages.insert_one(doc)

    emailed = False
    if CONTACT_EMAIL:
        try:
            await send_email(
                to=[CONTACT_EMAIL],
                subject=f"Portfolio — nouveau message de {input.name}",
                html=_contact_alert_html(input),
                idempotency_key=f"contact-{input.id}",
                reply_to=input.email,  # répondre = répondre au visiteur
            )
            emailed = True
        except Exception as exc:
            # le message est sauvegardé en base même si l'envoi échoue
            logging.getLogger(__name__).warning("contact alert email failed: %s", exc)

    return {"status": "ok", "emailed": emailed}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())  # background: a big index build must not block boot


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()  # stop a build still running before its client closes
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()
