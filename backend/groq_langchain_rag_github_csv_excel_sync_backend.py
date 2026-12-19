"""
PragyanAI — Groq + LangChain RAG Chatbot & GitHub CSV / Daily Excel Sync Service
================================================================================
Only used for AI Chat (/api/chat) & Submit Interest (/api/interest).
Rest of the website runs 100% statically on Netlify.

Run API Server:
    uvicorn rag_groq_backend:app --host 0.0.0.0 --port 8000 --reload

Run Interactive CLI Mode:
    python rag_groq_backend.py --cli
"""

import os
import io
import csv
import sys
import uuid
import base64
import logging
from datetime import datetime, timezone, timedelta
from typing import List, Dict, Any, Optional, Tuple

import requests
from dotenv import load_dotenv
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

import openpyxl
from openpyxl.styles import Font, PatternFill, Alignment

from langchain_community.document_loaders import PyPDFLoader
from langchain_text_splitters import RecursiveCharacterTextSplitter
from langchain_community.embeddings import HuggingFaceEmbeddings
from langchain_community.vectorstores import FAISS
from langchain_groq import ChatGroq
from langchain_core.prompts import ChatPromptTemplate
from langchain_core.output_parsers import StrOutputParser

load_dotenv()

logging.basicConfig(level=logging.INFO, format="%(asctime)s [%(levelname)s] %(message)s")
logger = logging.getLogger("pragyanai_rag")

# ==============================================================================
# CONFIGURATION
# ==============================================================================
GROQ_API_KEY = os.getenv("GROQ_API_KEY", "")
GROQ_MODEL = os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile")

GITHUB_TOKEN = os.getenv("GITHUB_TOKEN", "")
GITHUB_REPO = os.getenv(
    "GITHUB_REPO", "pragyanaischool/PragyanAI_Super_ELITE_PROGRAM_6Month_6Month"
)
GITHUB_BRANCH = os.getenv("GITHUB_BRANCH", "main")

CSV_REPO_PATH = os.getenv("CSV_REPO_PATH", "logs/pragyanai_chat_logs.csv")
LEADS_CSV_REPO_PATH = os.getenv("LEADS_CSV_REPO_PATH", "logs/pragyanai_interest_leads.csv")
EXCEL_REPO_PATH = os.getenv("EXCEL_REPO_PATH", "logs/pragyanai_daily_logs.xlsx")

PDF_FILES = [
    "Passed Out Student Program - Pitch.pdf",
    "PragyanAI - 6 Month Plus 6 Months - Unique Programs.pdf",
]
FAISS_INDEX_DIR = "faiss_index"

IST = timezone(timedelta(hours=5, minutes=30))

CSV_HEADERS = [
    "log_id",
    "timestamp_ist",
    "date",
    "user_name",
    "user_query",
    "rag_answer",
    "sources",
    "status_note",
]

LEAD_HEADERS = [
    "lead_id",
    "timestamp_ist",
    "date",
    "full_name",
    "phone",
    "email",
    "profile",
    "track",
    "message",
    "status",
]


def get_ist_now() -> datetime:
    return datetime.now(IST)


# ==============================================================================
# 1. GITHUB READ / WRITE / MODIFY CLIENT
# ==============================================================================
class GitHubRepoSync:
    """Reads, creates, and updates files in a GitHub repository via REST API."""

    def __init__(self, token: str, repo: str, branch: str = "main"):
        self.token = token.strip()
        self.repo = repo.strip()
        self.branch = branch.strip()
        self.enabled = bool(self.token and self.repo)
        self.headers = {
            "Authorization": f"Bearer {self.token}",
            "Accept": "application/vnd.github+json",
            "X-GitHub-Api-Version": "2022-11-28",
        }

    def _url(self, file_path: str) -> str:
        return f"https://api.github.com/repos/{self.repo}/contents/{file_path}"

    def read_file(self, file_path: str) -> Tuple[Optional[bytes], Optional[str]]:
        if not self.enabled:
            logger.warning("GitHub sync disabled (missing GITHUB_TOKEN or GITHUB_REPO).")
            return None, None

        try:
            resp = requests.get(
                self._url(file_path),
                headers=self.headers,
                params={"ref": self.branch},
                timeout=20,
            )
            if resp.status_code == 200:
                data = resp.json()
                return base64.b64decode(data.get("content", "")), data.get("sha")
            elif resp.status_code == 404:
                logger.info(f"File '{file_path}' not found on GitHub yet. It will be created.")
                return None, None
            else:
                logger.error(f"GitHub read error ({resp.status_code}): {resp.text}")
                return None, None
        except Exception as exc:
            logger.error(f"Exception reading '{file_path}' from GitHub: {exc}")
            return None, None

    def write_or_update_file(
        self,
        file_path: str,
        content_bytes: bytes,
        commit_message: str,
        sha: Optional[str] = None,
    ) -> Dict[str, Any]:
        if not self.enabled:
            return {"synced": False, "reason": "GitHub credentials not configured"}

        try:
            if sha is None:
                _, sha = self.read_file(file_path)

            payload: Dict[str, Any] = {
                "message": commit_message,
                "content": base64.b64encode(content_bytes).decode("utf-8"),
                "branch": self.branch,
            }
            if sha:
                payload["sha"] = sha

            resp = requests.put(
                self._url(file_path),
                headers=self.headers,
                json=payload,
                timeout=30,
            )
            if resp.status_code in (200, 201):
                commit_sha = resp.json().get("commit", {}).get("sha", "")
                logger.info(f"Synced '{file_path}' to GitHub (commit: {commit_sha[:7]}).")
                return {"synced": True, "path": file_path, "commit_sha": commit_sha}
            else:
                logger.error(f"GitHub write error ({resp.status_code}): {resp.text}")
                return {"synced": False, "status_code": resp.status_code, "error": resp.text}
        except Exception as exc:
            logger.error(f"Exception writing '{file_path}' to GitHub: {exc}")
            return {"synced": False, "error": str(exc)}


# ==============================================================================
# 2. CSV & DAILY MULTI-SHEET EXCEL LOG MANAGER
# ==============================================================================
class DailyLogManager:
    def __init__(self, github_sync: GitHubRepoSync):
        self.gh = github_sync
        os.makedirs(os.path.dirname(CSV_REPO_PATH) or ".", exist_ok=True)
        os.makedirs(os.path.dirname(EXCEL_REPO_PATH) or ".", exist_ok=True)

    def _load_csv_rows(self) -> Tuple[List[Dict[str, str]], Optional[str]]:
        raw_bytes, sha = self.gh.read_file(CSV_REPO_PATH)
        if raw_bytes is not None:
            reader = csv.DictReader(io.StringIO(raw_bytes.decode("utf-8-sig")))
            return list(reader), sha

        if os.path.exists(CSV_REPO_PATH):
            with open(CSV_REPO_PATH, "r", encoding="utf-8-sig", newline="") as f:
                return list(csv.DictReader(f)), None

        return [], None

    def _save_csv_rows(
        self, rows: List[Dict[str, str]], sha: Optional[str], commit_msg: str
    ) -> Dict[str, Any]:
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=CSV_HEADERS)
        writer.writeheader()
        for r in rows:
            writer.writerow({h: r.get(h, "") for h in CSV_HEADERS})

        csv_bytes = output.getvalue().encode("utf-8")
        with open(CSV_REPO_PATH, "wb") as f:
            f.write(csv_bytes)

        return self.gh.write_or_update_file(CSV_REPO_PATH, csv_bytes, commit_msg, sha=sha)

    def append_csv_log(self, record: Dict[str, str]) -> Dict[str, Any]:
        rows, sha = self._load_csv_rows()
        rows.append(record)
        return self._save_csv_rows(rows, sha, f"Log chat {record['log_id']} to CSV ({record['date']})")

    def _load_workbook(self) -> Tuple[openpyxl.Workbook, Optional[str]]:
        raw_bytes, sha = self.gh.read_file(EXCEL_REPO_PATH)
        if raw_bytes is not None:
            return openpyxl.load_workbook(io.BytesIO(raw_bytes)), sha

        if os.path.exists(EXCEL_REPO_PATH):
            return openpyxl.load_workbook(EXCEL_REPO_PATH), None

        return openpyxl.Workbook(), None

    def _style_header_row(self, ws, headers: List[str], fill_hex: str = "0B1120") -> None:
        header_fill = PatternFill(start_color=fill_hex, end_color=fill_hex, fill_type="solid")
        header_font = Font(color="FFFFFF", bold=True)
        for col_idx, header in enumerate(headers, start=1):
            cell = ws.cell(row=1, column=col_idx, value=header)
            cell.fill = header_fill
            cell.font = header_font
            cell.alignment = Alignment(horizontal="left", vertical="center")

    def _save_workbook(
        self, wb: openpyxl.Workbook, sha: Optional[str], commit_msg: str
    ) -> Dict[str, Any]:
        buffer = io.BytesIO()
        wb.save(buffer)
        excel_bytes = buffer.getvalue()

        with open(EXCEL_REPO_PATH, "wb") as f:
            f.write(excel_bytes)

        return self.gh.write_or_update_file(EXCEL_REPO_PATH, excel_bytes, commit_msg, sha=sha)

    def append_daily_excel_log(self, record: Dict[str, str]) -> Dict[str, Any]:
        wb, sha = self._load_workbook()
        sheet_name = record["date"]

        if sheet_name in wb.sheetnames:
            ws = wb[sheet_name]
        else:
            ws = wb.create_sheet(title=sheet_name)
            self._style_header_row(ws, CSV_HEADERS, "0B1120")
            if "Sheet" in wb.sheetnames and wb["Sheet"].max_row == 1 and wb["Sheet"]["A1"].value is None:
                del wb["Sheet"]

        ws.append([record.get(h, "") for h in CSV_HEADERS])
        result = self._save_workbook(wb, sha, f"Update daily Excel sheet '{sheet_name}' with log {record['log_id']}")
        result["sheet_name"] = sheet_name
        return result

    def modify_log_note(self, log_id: str, new_status_note: str) -> Dict[str, Any]:
        rows, csv_sha = self._load_csv_rows()
        csv_updated = False
        target_date = None
        for row in rows:
            if row.get("log_id") == log_id:
                row["status_note"] = new_status_note
                target_date = row.get("date")
                csv_updated = True
                break

        csv_sync = {"synced": False, "reason": "log_id not found"}
        if csv_updated:
            csv_sync = self._save_csv_rows(rows, csv_sha, f"Modify log {log_id} status_note in CSV")

        wb, xl_sha = self._load_workbook()
        excel_updated = False
        sheets_to_check = [target_date] if (target_date and target_date in wb.sheetnames) else wb.sheetnames

        for sname in sheets_to_check:
            ws = wb[sname]
            for r_idx in range(2, ws.max_row + 1):
                if str(ws.cell(row=r_idx, column=1).value) == log_id:
                    ws.cell(row=r_idx, column=len(CSV_HEADERS), value=new_status_note)
                    excel_updated = True
                    break
            if excel_updated:
                break

        excel_sync = {"synced": False, "reason": "log_id not found"}
        if excel_updated:
            excel_sync = self._save_workbook(wb, xl_sha, f"Modify log {log_id} status_note in Excel")

        return {
            "log_id": log_id,
            "csv_updated": csv_updated,
            "excel_updated": excel_updated,
            "csv_sync": csv_sync,
            "excel_sync": excel_sync,
        }

    def append_interest_lead(self, lead: Dict[str, str]) -> Dict[str, Any]:
        raw_bytes, csv_sha = self.gh.read_file(LEADS_CSV_REPO_PATH)
        rows: List[Dict[str, str]] = []
        if raw_bytes is not None:
            rows = list(csv.DictReader(io.StringIO(raw_bytes.decode("utf-8-sig"))))
        elif os.path.exists(LEADS_CSV_REPO_PATH):
            with open(LEADS_CSV_REPO_PATH, "r", encoding="utf-8-sig", newline="") as f:
                rows = list(csv.DictReader(f))

        rows.append(lead)
        output = io.StringIO()
        writer = csv.DictWriter(output, fieldnames=LEAD_HEADERS)
        writer.writeheader()
        for r in rows:
            writer.writerow({h: r.get(h, "") for h in LEAD_HEADERS})
        csv_bytes = output.getvalue().encode("utf-8")

        os.makedirs(os.path.dirname(LEADS_CSV_REPO_PATH) or ".", exist_ok=True)
        with open(LEADS_CSV_REPO_PATH, "wb") as f:
            f.write(csv_bytes)

        csv_sync = self.gh.write_or_update_file(
            LEADS_CSV_REPO_PATH,
            csv_bytes,
            f"Log interest lead {lead['lead_id']} ({lead['date']})",
            sha=csv_sha,
        )

        wb, xl_sha = self._load_workbook()
        sheet_name = f"Leads_{lead['date']}"
        if sheet_name in wb.sheetnames:
            ws = wb[sheet_name]
        else:
            ws = wb.create_sheet(title=sheet_name)
            self._style_header_row(ws, LEAD_HEADERS, "F97316")
            if "Sheet" in wb.sheetnames and wb["Sheet"].max_row == 1 and wb["Sheet"]["A1"].value is None:
                del wb["Sheet"]

        ws.append([lead.get(h, "") for h in LEAD_HEADERS])
        excel_sync = self._save_workbook(
            wb, xl_sha, f"Update daily leads Excel sheet '{sheet_name}' with {lead['lead_id']}"
        )
        excel_sync["sheet_name"] = sheet_name

        return {"csv": csv_sync, "excel": excel_sync}


# ==============================================================================
# 3. GROQ + LANGCHAIN RAG ENGINE
# ==============================================================================
class PragyanRAGChatbot:
    def __init__(self):
        self.embeddings = HuggingFaceEmbeddings(model_name="sentence-transformers/all-MiniLM-L6-v2")
        self.vectorstore = self._load_or_build_index()
        self.retriever = self.vectorstore.as_retriever(search_kwargs={"k": 4})

        if not GROQ_API_KEY:
            logger.warning("GROQ_API_KEY is not set! Set it in .env before querying Groq LLM.")

        self.llm = ChatGroq(
            groq_api_key=GROQ_API_KEY,
            model_name=GROQ_MODEL,
            temperature=0.2,
            max_tokens=1024,
        )

        self.prompt = ChatPromptTemplate.from_messages([
            (
                "system",
                "You are the official PragyanAI Document RAG Assistant (Grow with Gyan). "
                "Answer the user's question accurately and concisely using ONLY the retrieved "
                "context from PragyanAI's official program PDFs. Cite source numbers like [Source 1]. "
                "If the answer is not in the context, state that clearly and suggest contacting "
                "Sateesh Ambesange at +91-9741007422 or sateesh.ambesange@pragyanai.com.\n\n"
                "Retrieved Context:\n{context}",
            ),
            ("human", "{question}"),
        ])

        self.chain = self.prompt | self.llm | StrOutputParser()

    def _load_or_build_index(self) -> FAISS:
        if os.path.exists(FAISS_INDEX_DIR):
            logger.info(f"Loading existing FAISS index from '{FAISS_INDEX_DIR}'...")
            return FAISS.load_local(
                FAISS_INDEX_DIR, self.embeddings, allow_dangerous_deserialization=True
            )

        all_docs = []
        for pdf_path in PDF_FILES:
            if os.path.exists(pdf_path):
                logger.info(f"Loading PDF: {pdf_path}")
                loader = PyPDFLoader(pdf_path)
                docs = loader.load()
                for d in docs:
                    d.metadata["source_file"] = os.path.basename(pdf_path)
                all_docs.extend(docs)
            else:
                logger.warning(f"PDF not found at path: {pdf_path}")

        if not all_docs:
            raise FileNotFoundError(f"No PDF files found! Place {PDF_FILES} in the repository root.")

        splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000, chunk_overlap=150, separators=["\n\n", "\n", ".", " ", ""]
        )
        chunks = splitter.split_documents(all_docs)
        vs = FAISS.from_documents(chunks, self.embeddings)
        vs.save_local(FAISS_INDEX_DIR)
        return vs

    def ask(self, question: str) -> Dict[str, Any]:
        docs = self.retriever.invoke(question)
        citations = []
        context_parts = []

        for idx, doc in enumerate(docs, start=1):
            src_file = doc.metadata.get("source_file", "PragyanAI PDF")
            page_num = doc.metadata.get("page", 0) + 1
            snippet = doc.page_content.strip().replace("\n", " ")
            citations.append({
                "source_id": idx,
                "document": f"{src_file} (Page {page_num})",
                "excerpt": snippet[:320] + ("..." if len(snippet) > 320 else ""),
            })
            context_parts.append(f"[Source {idx}: {src_file}, Page {page_num}]\n{doc.page_content}")

        answer = self.chain.invoke({"context": "\n\n".join(context_parts), "question": question})
        return {
            "answer": answer,
            "citations": citations,
            "model": f"Groq ({GROQ_MODEL}) + LangChain RAG",
        }


# ==============================================================================
# 4. FASTAPI APPLICATION
# ==============================================================================
app = FastAPI(title="PragyanAI Groq LangChain RAG & GitHub Daily Excel API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

github_sync = GitHubRepoSync(GITHUB_TOKEN, GITHUB_REPO, GITHUB_BRANCH)
log_manager = DailyLogManager(github_sync)
rag_bot: Optional[PragyanRAGChatbot] = None


def get_rag_bot() -> PragyanRAGChatbot:
    global rag_bot
    if rag_bot is None:
        rag_bot = PragyanRAGChatbot()
    return rag_bot


class ChatRequest(BaseModel):
    question: str = Field(..., min_length=2)
    user_name: str = Field(default="Website Visitor")


class ModifyLogRequest(BaseModel):
    log_id: str = Field(...)
    status_note: str = Field(...)


class InterestRequest(BaseModel):
    full_name: str = Field(..., min_length=2)
    phone: str = Field(..., min_length=6)
    email: str = Field(..., min_length=5)
    profile: str = Field(default="")
    track: str = Field(default="")
    message: str = Field(default="")


@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "groq_configured": bool(GROQ_API_KEY),
        "github_sync_enabled": github_sync.enabled,
        "today_sheet": get_ist_now().strftime("%Y-%m-%d"),
    }


@app.post("/api/chat")
def chat_endpoint(req: ChatRequest):
    try:
        bot = get_rag_bot()
        rag_result = bot.ask(req.question)
        now = get_ist_now()
        log_id = f"PG-{uuid.uuid4().hex[:8].upper()}"

        record = {
            "log_id": log_id,
            "timestamp_ist": now.strftime("%Y-%m-%d %H:%M:%S IST"),
            "date": now.strftime("%Y-%m-%d"),
            "user_name": req.user_name,
            "user_query": req.question,
            "rag_answer": rag_result["answer"],
            "sources": "; ".join(c["document"] for c in rag_result["citations"]),
            "status_note": "Logged via Groq RAG",
        }

        csv_sync = log_manager.append_csv_log(record)
        excel_sync = log_manager.append_daily_excel_log(record)

        return {
            "log_id": log_id,
            "answer": rag_result["answer"],
            "model": rag_result["model"],
            "citations": rag_result["citations"],
            "github_sync": {"csv": csv_sync, "excel": excel_sync},
        }
    except Exception as exc:
        logger.exception("Error in /api/chat")
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/api/logs/csv")
def read_csv_logs():
    rows, _ = log_manager._load_csv_rows()
    return {"count": len(rows), "rows": rows[-50:]}


@app.post("/api/logs/modify")
def modify_log_endpoint(req: ModifyLogRequest):
    result = log_manager.modify_log_note(req.log_id, req.status_note)
    if not result["csv_updated"] and not result["excel_updated"]:
        raise HTTPException(status_code=404, detail=f"Log ID '{req.log_id}' not found.")
    return result


@app.post("/api/interest")
def submit_interest_endpoint(req: InterestRequest):
    try:
        now = get_ist_now()
        lead_id = f"LEAD-{uuid.uuid4().hex[:8].upper()}"
        lead_record = {
            "lead_id": lead_id,
            "timestamp_ist": now.strftime("%Y-%m-%d %H:%M:%S IST"),
            "date": now.strftime("%Y-%m-%d"),
            "full_name": req.full_name,
            "phone": req.phone,
            "email": req.email,
            "profile": req.profile,
            "track": req.track,
            "message": req.message,
            "status": "New Inquiry",
        }
        sync_res = log_manager.append_interest_lead(lead_record)
        return {"lead_id": lead_id, "status": "received", "github_sync": sync_res}
    except Exception as exc:
        logger.exception("Error in /api/interest")
        raise HTTPException(status_code=500, detail=str(exc))


if __name__ == "__main__":
    if "--cli" in sys.argv:
        print("\n=== PragyanAI Groq + LangChain RAG CLI (GitHub CSV & Daily Excel Sync) ===")
        bot = get_rag_bot()
        while True:
            q = input("\nAsk PragyanAI (or 'exit'): ").strip()
            if q.lower() in ("exit", "quit"):
                break
            if not q:
                continue
            res = bot.ask(q)
            print(f"\n[{res['model']}]\n{res['answer']}\n")
            now = get_ist_now()
            rec = {
                "log_id": f"PG-{uuid.uuid4().hex[:8].upper()}",
                "timestamp_ist": now.strftime("%Y-%m-%d %H:%M:%S IST"),
                "date": now.strftime("%Y-%m-%d"),
                "user_name": "CLI User",
                "user_query": q,
                "rag_answer": res["answer"],
                "sources": "; ".join(c["document"] for c in res["citations"]),
                "status_note": "Logged via CLI",
            }
            c_sync = log_manager.append_csv_log(rec)
            e_sync = log_manager.append_daily_excel_log(rec)
            print(f"CSV Sync: {c_sync} | Excel Daily Sheet Sync: {e_sync}")
    else:
        import uvicorn
        uvicorn.run("rag_groq_backend:app", host="0.0.0.0", port=8000, reload=True)
