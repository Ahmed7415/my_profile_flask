from __future__ import annotations


KEYWORDS = {
    "auth": {"login", "signup", "account", "user", "profile", "dashboard", "portal"},
    "store": {"shop", "store", "cart", "payment", "product", "order", "checkout"},
    "booking": {"booking", "reservation", "appointment", "calendar", "schedule"},
    "content": {"blog", "article", "news", "post", "course", "lesson"},
    "admin": {"admin", "manage", "crm", "report", "analytics", "panel"},
    "automation": {"automation", "script", "excel", "file", "report", "clean", "data"},
    "contact": {"contact", "message", "email", "whatsapp", "lead"},
}


def _words(text: str) -> set[str]:
    return {word.strip(".,!?;:()[]{}").lower() for word in text.split()}


def _matches(words: set[str]) -> set[str]:
    return {group for group, terms in KEYWORDS.items() if words & terms}


def _project_type(groups: set[str]) -> str:
    if "store" in groups:
        return "Online store"
    if "automation" in groups:
        return "Automation tool"
    if "booking" in groups:
        return "Booking website"
    if "admin" in groups or "auth" in groups:
        return "Dashboard / client portal"
    if "content" in groups:
        return "Content website"
    return "Business website"


def _recommended_pages(groups: set[str], project_type: str) -> list[str]:
    pages = ["Home", "About / value", "Contact"]
    if project_type == "Online store":
        pages += ["Products", "Product details", "Cart / checkout", "Order confirmation"]
    elif project_type == "Dashboard / client portal":
        pages += ["Login", "Dashboard", "Profile", "Project room"]
    elif project_type == "Automation tool":
        pages += ["Tool input", "Results", "Export report"]
    elif project_type == "Booking website":
        pages += ["Services", "Booking calendar", "Confirmation"]
    elif project_type == "Content website":
        pages += ["Articles", "Article detail", "Search"]
    else:
        pages += ["Services", "Projects", "Pricing"]
    if "admin" in groups:
        pages.append("Admin panel")
    return list(dict.fromkeys(pages))


def _features(groups: set[str]) -> list[str]:
    features = ["Responsive design", "Fast navigation", "Contact CTA"]
    if "auth" in groups:
        features += ["Signup and login", "Protected dashboard", "User profile"]
    if "store" in groups:
        features += ["Product catalog", "Cart", "Order workflow"]
    if "booking" in groups:
        features += ["Booking form", "Availability calendar", "Confirmation message"]
    if "admin" in groups:
        features += ["Admin dashboard", "Lead tracking", "Reports"]
    if "automation" in groups:
        features += ["File upload/input", "Automated processing", "Downloadable results"]
    if "content" in groups:
        features += ["Content manager", "Search/filter", "SEO-friendly pages"]
    return list(dict.fromkeys(features))


def _stack(groups: set[str]) -> list[str]:
    stack = ["Flask", "SQLite", "Jinja templates", "Vanilla JavaScript", "Pytest"]
    if "automation" in groups:
        stack += ["Pandas", "NumPy"]
    if "admin" in groups or "auth" in groups:
        stack += ["Session auth", "CSRF protection"]
    return list(dict.fromkeys(stack))


def _roadmap(groups: set[str]) -> list[dict[str, str]]:
    roadmap = [
        {"phase": "Discovery", "work": "Confirm pages, users, main goal, and success criteria."},
        {"phase": "Prototype", "work": "Build the first responsive UI and main navigation."},
        {"phase": "Backend", "work": "Add Flask routes, forms, database tables, and validation."},
        {"phase": "Testing", "work": "Test pages, forms, edge cases, and mobile layout."},
        {"phase": "Launch", "work": "Prepare environment variables, WSGI server, and final checklist."},
    ]
    if "store" in groups:
        roadmap.insert(3, {"phase": "Orders", "work": "Connect product, cart, and order-confirmation flows."})
    if "automation" in groups:
        roadmap.insert(2, {"phase": "Logic", "work": "Implement data processing and export workflow."})
    return roadmap


def _risks(groups: set[str], idea: str) -> list[str]:
    risks = []
    if len(idea) < 80:
        risks.append("The idea is short. Ask for exact pages, examples, and must-have features.")
    if "store" in groups:
        risks.append("Payments and orders need careful testing before launch.")
    if "auth" in groups:
        risks.append("Login systems need secure sessions, password hashing, and CSRF checks.")
    if "booking" in groups:
        risks.append("Availability rules must be clear to avoid double bookings.")
    if not risks:
        risks.append("Scope can grow. Keep version 1 focused on the main visitor action.")
    return risks


def _score(groups: set[str], idea: str) -> int:
    score = 50 + min(len(groups) * 8, 32)
    if len(idea) >= 120:
        score += 12
    elif len(idea) >= 60:
        score += 7
    return max(35, min(score, 96))


def build_project_blueprint(payload: dict) -> dict:
    idea = (payload.get("idea") or "").strip()
    audience = (payload.get("audience") or "Website visitors").strip()
    goal = (payload.get("goal") or "Get more project requests").strip()
    words = _words(idea)
    groups = _matches(words)
    project_type = _project_type(groups)
    score = _score(groups, idea)

    return {
        "project_type": project_type,
        "audience": audience,
        "goal": goal,
        "score": score,
        "summary": f"Build a {project_type.lower()} for {audience} focused on: {goal}.",
        "pages": _recommended_pages(groups, project_type),
        "features": _features(groups),
        "stack": _stack(groups),
        "roadmap": _roadmap(groups),
        "risks": _risks(groups, idea),
        "launch_checklist": [
            "Test every form on mobile and desktop.",
            "Add real contact links and clear CTAs.",
            "Protect secrets with environment variables.",
            "Run the full test suite before launch.",
            "Create a short demo path for first-time visitors.",
        ],
    }
