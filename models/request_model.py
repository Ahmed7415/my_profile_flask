from models.db import get_db


def _request_score(project_type: str, budget: str, timeline: str, message: str) -> int:
    score = 45
    score += {
        "portfolio": 10,
        "business": 14,
        "store": 18,
        "dashboard": 20,
        "automation": 16,
    }.get(project_type, 8)
    score += {"starter": 4, "standard": 10, "pro": 16, "not_sure": 6}.get(budget, 5)
    score += {"flexible": 14, "normal": 10, "fast": 4, "urgent": -4}.get(timeline, 6)
    if len(message.strip()) >= 80:
        score += 10
    elif len(message.strip()) >= 35:
        score += 5
    return max(1, min(score, 100))


def _next_step(score: int, timeline: str) -> str:
    if score >= 82:
        return "High-priority lead: reply with a clear proposal and suggested start date."
    if timeline in {"fast", "urgent"}:
        return "Ask for must-have features first, then send a smaller launch plan."
    return "Reply with 3 scope questions, then invite the visitor to the quote builder."


def create_project_request(payload: dict) -> int:
    name = (payload.get("name") or "").strip()
    email = (payload.get("email") or "").strip().lower()
    project_type = (payload.get("project_type") or "business").strip()
    budget = (payload.get("budget") or "not_sure").strip()
    timeline = (payload.get("timeline") or "normal").strip()
    message = (payload.get("message") or "").strip()
    score = _request_score(project_type, budget, timeline, message)
    next_step = _next_step(score, timeline)

    conn = get_db()
    try:
        cursor = conn.execute(
            """
            INSERT INTO project_requests(
                name, email, project_type, budget, timeline, message, lead_score, next_step
            )
            VALUES(?,?,?,?,?,?,?,?)
            """,
            (name, email, project_type, budget, timeline, message, score, next_step),
        )
        conn.commit()
        return cursor.lastrowid
    except Exception:
        conn.rollback()
        raise
    finally:
        conn.close()


def get_project_request(request_id: int):
    conn = get_db()
    try:
        return conn.execute("SELECT * FROM project_requests WHERE id=?", (request_id,)).fetchone()
    finally:
        conn.close()


def list_project_requests(limit: int = 20):
    conn = get_db()
    try:
        return conn.execute(
            """
            SELECT *
            FROM project_requests
            ORDER BY status='new' DESC, lead_score DESC, id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    finally:
        conn.close()


def project_request_stats():
    conn = get_db()
    try:
        row = conn.execute(
            """
            SELECT
                COUNT(*) AS total,
                SUM(CASE WHEN status='new' THEN 1 ELSE 0 END) AS new_count,
                COALESCE(MAX(lead_score), 0) AS best_score
            FROM project_requests
            """
        ).fetchone()
        return {
            "total": int(row["total"] or 0),
            "new_count": int(row["new_count"] or 0),
            "best_score": int(row["best_score"] or 0),
        }
    finally:
        conn.close()
