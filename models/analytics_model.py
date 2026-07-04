from models.db import get_db


def record_analytics_event(
    event_type: str,
    *,
    visitor_id: str | None = None,
    user_id: int | None = None,
    path: str = "",
) -> None:
    conn = get_db()
    try:
        conn.execute(
            """
            INSERT INTO analytics_events(event_type, visitor_id, user_id, path)
            VALUES(?,?,?,?)
            """,
            (event_type, visitor_id, user_id, path[:240]),
        )
        conn.commit()
    finally:
        conn.close()


def analytics_summary() -> dict:
    conn = get_db()
    try:
        row = conn.execute(
            """
            SELECT
                SUM(CASE WHEN event_type='page_view' THEN 1 ELSE 0 END) AS page_views,
                COUNT(DISTINCT CASE WHEN event_type='page_view' THEN visitor_id END) AS visitors,
                SUM(CASE WHEN event_type='login' THEN 1 ELSE 0 END) AS logins,
                SUM(CASE WHEN event_type='page_view' AND date(created_at)=date('now') THEN 1 ELSE 0 END) AS page_views_today,
                COUNT(DISTINCT CASE WHEN event_type='page_view' AND date(created_at)=date('now') THEN visitor_id END) AS visitors_today,
                SUM(CASE WHEN event_type='login' AND date(created_at)=date('now') THEN 1 ELSE 0 END) AS logins_today
            FROM analytics_events
            """
        ).fetchone()

        top_pages = conn.execute(
            """
            SELECT path AS label, COUNT(*) AS count
            FROM analytics_events
            WHERE event_type='page_view' AND path != ''
            GROUP BY path
            ORDER BY count DESC, label ASC
            LIMIT 6
            """
        ).fetchall()

        registered_users = conn.execute("SELECT COUNT(*) AS count FROM users").fetchone()["count"]
        logged_visitors = conn.execute(
            "SELECT COUNT(DISTINCT visitor_id) AS count FROM analytics_events WHERE event_type='login' AND visitor_id IS NOT NULL"
        ).fetchone()["count"]
        visitors = int(row["visitors"] or 0)
        conversion_rate = round((int(logged_visitors or 0) / visitors) * 100) if visitors else 0

        daily_traffic = conn.execute(
            """
            WITH RECURSIVE dates(day) AS (
                SELECT date('now', '-6 days')
                UNION ALL
                SELECT date(day, '+1 day') FROM dates WHERE day < date('now')
            )
            SELECT
                substr(dates.day, 6) AS label,
                COUNT(analytics_events.id) AS count
            FROM dates
            LEFT JOIN analytics_events
                ON date(analytics_events.created_at)=dates.day
                AND analytics_events.event_type='page_view'
            GROUP BY dates.day
            ORDER BY dates.day ASC
            """
        ).fetchall()

        return {
            "page_views": int(row["page_views"] or 0),
            "visitors": visitors,
            "logins": int(row["logins"] or 0),
            "page_views_today": int(row["page_views_today"] or 0),
            "visitors_today": int(row["visitors_today"] or 0),
            "logins_today": int(row["logins_today"] or 0),
            "registered_users": int(registered_users or 0),
            "conversion_rate": int(conversion_rate),
            "top_pages": [{"label": page["label"], "count": page["count"]} for page in top_pages],
            "daily_traffic": [{"label": day["label"], "count": day["count"]} for day in daily_traffic],
        }
    finally:
        conn.close()


def list_analytics_events(limit: int = 5000):
    conn = get_db()
    try:
        return conn.execute(
            """
            SELECT ae.event_type, ae.path, ae.created_at, u.username
            FROM analytics_events ae
            LEFT JOIN users u ON u.id=ae.user_id
            ORDER BY ae.id DESC
            LIMIT ?
            """,
            (limit,),
        ).fetchall()
    finally:
        conn.close()
