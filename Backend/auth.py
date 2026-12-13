"""JWT authentication helpers (HS256, no external dependencies)."""

from __future__ import annotations

import base64
import hashlib
import hmac
import json
import os
import time

from fastapi import Header, HTTPException

SECRET = os.environ.get(
    "DUOLINGO_JWT_SECRET",
    "dev-duolingo-secret-change-me",
)
TOKEN_TTL_SECONDS = 7 * 24 * 3600
GUEST_USER_ID = 1


def _b64e(data: bytes) -> str:
    return base64.urlsafe_b64encode(data).rstrip(b"=").decode()


def _b64d(data: str) -> bytes:
    return base64.urlsafe_b64decode(data + "=" * (-len(data) % 4))


def hash_password(password: str) -> str:
    salt = os.urandom(16)
    digest = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 200_000)
    return f"{_b64e(salt)}${_b64e(digest)}"


def verify_password(password: str, stored: str | None) -> bool:
    if not stored or "$" not in stored:
        return False

    try:
        salt_b64, digest_b64 = stored.split("$", 1)
        salt = _b64d(salt_b64)
        expected = _b64d(digest_b64)
    except Exception:
        return False

    actual = hashlib.pbkdf2_hmac("sha256", password.encode("utf-8"), salt, 200_000)
    return hmac.compare_digest(actual, expected)


def create_token(user_id: int) -> str:
    now = int(time.time())
    header = {"alg": "HS256", "typ": "JWT"}
    payload = {"sub": str(user_id), "iat": now, "exp": now + TOKEN_TTL_SECONDS}

    segments = [
        _b64e(json.dumps(header, separators=(",", ":")).encode("utf-8")),
        _b64e(json.dumps(payload, separators=(",", ":")).encode("utf-8")),
    ]
    signing_input = ".".join(segments).encode("utf-8")
    signature = hmac.new(SECRET.encode("utf-8"), signing_input, hashlib.sha256).digest()
    segments.append(_b64e(signature))
    return ".".join(segments)


def decode_token(token: str) -> int:
    try:
        header_b64, payload_b64, signature_b64 = token.split(".")
        signing_input = f"{header_b64}.{payload_b64}".encode("utf-8")
        expected = hmac.new(
            SECRET.encode("utf-8"), signing_input, hashlib.sha256
        ).digest()

        if not hmac.compare_digest(expected, _b64d(signature_b64)):
            raise ValueError("Bad signature")

        payload = json.loads(_b64d(payload_b64))
        if int(payload.get("exp", 0)) < time.time():
            raise ValueError("Expired")
        user_id = int(payload["sub"])
    except Exception as exc:
        raise HTTPException(status_code=401, detail="Invalid or expired token") from exc

    return user_id


def _bearer_token(authorization: str | None) -> str | None:
    if not authorization:
        return None
    scheme, _, token = authorization.partition(" ")
    if scheme.lower() != "bearer" or not token.strip():
        raise HTTPException(status_code=401, detail="Invalid authorization header")
    return token.strip()


def current_user_id(authorization: str | None = Header(default=None)) -> int:
    """Resolve the signed-in user, or fall back to the guest learner."""
    token = _bearer_token(authorization)
    if token is None:
        return GUEST_USER_ID
    return decode_token(token)


def required_user_id(authorization: str | None = Header(default=None)) -> int:
    token = _bearer_token(authorization)
    if token is None:
        raise HTTPException(status_code=401, detail="Please sign in")
    return decode_token(token)
