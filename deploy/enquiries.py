"""Private store for the public LUMIBION contact form."""

from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, HTTPServer
import json
import os
from pathlib import Path
import re
import tempfile
from time import monotonic, time
from urllib.parse import parse_qs

MAX_REQUEST = 32768
RETENTION = 90 * 24 * 60 * 60
LIMITS = {"name": 100, "organisation": 140, "email": 200, "message": 3000}
TOPICS = {"0": "Research", "1": "Field trial", "2": "Investment"}
FIELD_NAMES = LIMITS.keys() | {"topic", "fax"}
EMAIL = re.compile(r"[^\s@<>]+@[^\s@<>.]+(?:\.[^\s@<>.]+)+\Z")
ORIGIN = os.environ.get("LUMIBION_ORIGIN", "https://lumibion.com")
INBOX = Path(os.environ["STATE_DIRECTORY"])


def read_submission(body):
    fields = parse_qs(body.decode("utf-8"), keep_blank_values=True, strict_parsing=True,
                      errors="strict", max_num_fields=len(FIELD_NAMES))
    if fields.keys() - FIELD_NAMES or any(len(values) != 1 for values in fields.values()):
        raise ValueError("Unexpected fields")
    return {key: values[0].strip() for key, values in fields.items()}


def save_submission(fields):
    enquiry = {key: fields.get(key, "") for key in LIMITS}
    for key, limit in LIMITS.items():
        value = enquiry[key]
        if len(value) > limit or (key != "organisation" and not value):
            raise ValueError("Invalid field length")
        if any(ord(char) < 32 and (key != "message" or char not in "\r\n\t") for char in value):
            raise ValueError("Invalid field characters")
    if not EMAIL.fullmatch(enquiry["email"]) or fields.get("topic") not in TOPICS:
        raise ValueError("Invalid address or topic")
    enquiry["topic"] = TOPICS[fields["topic"]]
    received = datetime.now(timezone.utc)
    enquiry["received_at"] = received.isoformat()
    temporary_path = None
    try:
        with tempfile.NamedTemporaryFile(mode="w", encoding="utf-8", dir=INBOX, delete=False) as file:
            temporary_path = Path(file.name)
            json.dump(enquiry, file, ensure_ascii=False, indent=2)
            file.write("\n")
            file.flush()
            os.fsync(file.fileno())
        temporary_path.replace(INBOX / f"{received:%Y%m%dT%H%M%SZ}-{temporary_path.name}.json")
    finally:
        if temporary_path:
            temporary_path.unlink(missing_ok=True)


class EnquiryHandler(BaseHTTPRequestHandler):
    def setup(self):
        super().setup()
        self.connection.settimeout(5)

    def log_message(self, *_args):
        return

    def reply(self, status, message):
        if "application/json" in self.headers.get("Accept", ""):
            data = json.dumps({"ok": status == 200, "message": message}).encode()
            content_type = "application/json; charset=utf-8"
        else:
            data = ("<!doctype html><html lang='en'><meta charset='utf-8'>"
                    "<meta name='viewport' content='width=device-width, initial-scale=1'>"
                    "<title>LUMIBION contact</title><main><h1>Contact LUMIBION</h1>"
                    f"<p>{message}</p><a href='/partnership/'>Return to the contact page</a></main></html>").encode()
            content_type = "text/html; charset=utf-8"
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path != "/api/enquiries":
            return self.reply(404, "Page not found.")
        if self.headers.get("Origin") != ORIGIN:
            return self.reply(403, "Open the contact page on lumibion.com and try again.")
        if self.headers.get_content_type() != "application/x-www-form-urlencoded":
            return self.reply(415, "This format is unsupported.")
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if not 0 < length <= MAX_REQUEST:
                return self.reply(413, "The message is too large.")
            fields = read_submission(self.rfile.read(length))
            if not fields.get("fax"):
                save_submission(fields)
        except ValueError:
            return self.reply(400, "Check the contact details and message, then try again.")
        except OSError:
            return self.reply(503, "The form is temporarily unavailable. Please try again.")
        self.reply(200, "Your enquiry was sent. Thank you.")


class EnquiryServer(HTTPServer):
    next_cleanup = 0

    def service_actions(self):
        if monotonic() < self.next_cleanup:
            return
        self.next_cleanup = monotonic() + 60 * 60
        expiry = time() - RETENTION
        for path in INBOX.glob("*.json"):
            try:
                if path.stat().st_mtime < expiry:
                    path.unlink()
            except OSError:
                continue


if __name__ == "__main__":
    EnquiryServer(("127.0.0.1", 8374), EnquiryHandler).serve_forever()
