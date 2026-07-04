import csv
from io import StringIO

from flask import Blueprint, Response, flash, redirect, render_template, request, session, url_for

from models.analytics_model import analytics_summary, list_analytics_events
from models.quote_model import (
    add_project_message,
    ai_reply_for_lead,
    get_client_project,
    list_admin_leads,
    list_all_client_projects,
    list_recent_quote_predictions,
    project_room_data,
    quote_prediction_stats,
)
from models.request_model import list_project_requests, project_request_stats
from utils.decorators import admin_required


admin_bp = Blueprint("admin", __name__)


@admin_bp.get("/admin")
@admin_required
def admin_dashboard():
    stats = quote_prediction_stats()
    analytics = analytics_summary()
    recent_quotes = list_recent_quote_predictions()
    leads = list_admin_leads()
    projects = list_all_client_projects()
    project_requests = list_project_requests()
    request_stats = project_request_stats()
    ai_replies = {lead["id"]: ai_reply_for_lead(lead) for lead in leads}
    return render_template(
        "admin.html",
        stats=stats,
        analytics=analytics,
        recent_quotes=recent_quotes,
        leads=leads,
        projects=projects,
        project_requests=project_requests,
        request_stats=request_stats,
        ai_replies=ai_replies,
    )


@admin_bp.get("/admin/analytics.csv")
@admin_required
def analytics_csv():
    output = StringIO()
    writer = csv.writer(output)
    writer.writerow(["event", "page", "user", "created_at"])
    for event in list_analytics_events():
        writer.writerow(
            [
                event["event_type"],
                event["path"],
                event["username"] or "Visitor",
                event["created_at"],
            ]
        )
    return Response(
        output.getvalue(),
        mimetype="text/csv",
        headers={"Content-Disposition": "attachment; filename=codac-analytics.csv"},
    )


@admin_bp.get("/admin/projects/<int:project_id>")
@admin_required
def admin_project_room(project_id):
    project = get_client_project(project_id, is_admin=True)
    if not project:
        flash("Project room was not found.", "error")
        return redirect(url_for("admin.admin_dashboard"))
    room = project_room_data(project_id)
    return render_template("project_room.html", project=project, room=room, admin_view=True)


@admin_bp.post("/admin/projects/<int:project_id>/message")
@admin_required
def admin_project_message(project_id):
    project = get_client_project(project_id, is_admin=True)
    if not project:
        flash("Project room was not found.", "error")
        return redirect(url_for("admin.admin_dashboard"))
    add_project_message(project_id, session["user_id"], request.form.get("body"), is_admin=True)
    return redirect(url_for("admin.admin_project_room", project_id=project_id))
