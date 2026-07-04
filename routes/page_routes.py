from flask import Blueprint, Response, current_app, flash, redirect, render_template, request, url_for

from models.analytics_model import analytics_summary
from models.quote_model import get_case_study, list_case_studies, list_pricing_packages, list_testimonials
from models.request_model import create_project_request, get_project_request
from models.request_model import project_request_stats
from services.proposal_service import build_proposal_pdf, proposal_filename, proposal_payload_from_args

page_bp = Blueprint("pages", __name__)

@page_bp.get("/")
def index():
    return render_template(
        "index.html",
        analytics=analytics_summary(),
        request_stats=project_request_stats(),
    )

@page_bp.get("/about")
def about():
    return render_template("about.html")

@page_bp.get("/pages")
def pages_directory():
    return render_template("pages.html")

@page_bp.get("/services")
def services():
    return redirect(url_for("pages.about"), code=302)

@page_bp.get("/quote")
def quote():
    return render_template("quote.html")

@page_bp.get("/pricing")
def pricing():
    return render_template("pricing.html", packages=list_pricing_packages())

@page_bp.route("/request", methods=["GET", "POST"])
def project_request():
    brief = None
    form = {}
    if request.method == "POST":
        form = {
            "name": request.form.get("name", "").strip(),
            "email": request.form.get("email", "").strip(),
            "project_type": request.form.get("project_type", "business").strip(),
            "budget": request.form.get("budget", "not_sure").strip(),
            "timeline": request.form.get("timeline", "normal").strip(),
            "message": request.form.get("message", "").strip(),
        }
        errors = []
        if len(form["name"]) < 2:
            errors.append("Please enter your name.")
        if "@" not in form["email"] or "." not in form["email"]:
            errors.append("Please enter a real email address.")
        if len(form["message"]) < 20:
            errors.append("Please describe the project in at least 20 characters.")

        if errors:
            for error in errors:
                flash(error, "error")
        else:
            request_id = create_project_request(form)
            brief = get_project_request(request_id)
            flash("Project request saved. Ahmed can see it in the admin panel.", "success")

    return render_template("request.html", brief=brief, form=form)

@page_bp.get("/blueprint")
def blueprint():
    return render_template("blueprint.html")

@page_bp.get("/testimonials")
def testimonials():
    return render_template("testimonials.html", testimonials=list_testimonials())

@page_bp.get("/case-studies")
def case_studies():
    return render_template("case_studies.html", case_studies=list_case_studies())

@page_bp.get("/case-studies/<slug>")
def case_study_detail(slug):
    case_study = get_case_study(slug)
    if not case_study:
        return render_template("404.html"), 404
    return render_template("case_study_detail.html", case_study=case_study)

@page_bp.get("/quote/proposal.pdf")
def quote_proposal_pdf():
    payload = proposal_payload_from_args(request.args)
    pdf = build_proposal_pdf(
        payload,
        brand_name=current_app.config["BRAND_NAME"],
        contact_email=current_app.config["CONTACT_EMAIL"],
    )
    filename = proposal_filename(payload)
    return Response(
        pdf,
        mimetype="application/pdf",
        headers={"Content-Disposition": f'attachment; filename="{filename}"'},
    )

@page_bp.get("/projects")
def projects():
    return render_template("projects.html")

@page_bp.get("/blank")
def blank():
    return render_template("blank.html")
