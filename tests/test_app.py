from app import create_app


def signup(client, username="ahmed", email="ahmed@example.com", password="password123"):
    return client.post(
        "/signup",
        data={
            "username": username,
            "email": email,
            "password": password,
            "confirm_password": password,
        },
        follow_redirects=True,
    )


def login(client, identity="ahmed", password="password123"):
    return client.post(
        "/login",
        data={"identity": identity, "password": password},
        follow_redirects=True,
    )


def test_public_pages_load(client):
    for path in ["/", "/about", "/pages", "/pricing", "/request", "/blueprint", "/quote", "/projects", "/testimonials", "/case-studies"]:
        response = client.get(path)
        assert response.status_code == 200


def test_pages_directory_organizes_site_links(client):
    response = client.get("/pages")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "All Pages" in text
    assert "Main Website" in text
    assert "Blueprint Studio" in text
    assert "Quote Builder" in text
    assert "Project Request" in text
    assert "Website Score Audit" in text
    assert "Testimonials" in text
    assert "Case Studies" in text
    assert "Recommended Flow" in text
    assert "Login" in text


def test_logged_in_dots_menu_links_to_pages(client):
    signup(client)

    response = client.get("/dashboard")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'href="/pages"' in text
    assert ">Pages<" in text


def test_services_redirects_to_about(client):
    response = client.get("/services")

    assert response.status_code == 302
    assert response.headers["Location"].endswith("/about")


def test_main_navigation_is_simplified(client):
    response = client.get("/")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert '>Services<' not in text
    assert '>Pricing<' in text
    assert '>Quote<' in text
    assert 'href="/pages"' in text
    assert ">All Pages<" in text
    assert 'id="commandPalette"' in text
    assert 'id="commandInput"' in text
    assert 'href="/blog"' not in text


def test_command_palette_contains_site_directory(client):
    response = client.get("/")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'id="commandPalette"' in text
    for path in [
        "/",
        "/about",
        "/pricing",
        "/quote",
        "/projects",
        "/pages",
        "/testimonials",
        "/case-studies",
        "/request",
        "/blueprint",
        "/login",
        "/signup",
    ]:
        assert f'href="{path}"' in text


def test_floating_ask_widget_accepts_message(client):
    response = client.get("/")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'id="askHelper"' in text
    assert 'id="askHelperForm"' in text
    assert 'id="askHelperMessage"' in text
    assert 'data-contact-email="ah0349900@gmail.com"' in text
    assert "Send Message" in text


def test_language_switcher_renders(client):
    response = client.get("/")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'data-lang-option="en"' in text
    assert 'data-lang-option="ar"' in text
    assert 'data-lang-option="fr"' in text
    assert 'data-i18n="nav.home"' in text
    assert 'data-i18n="ask.send"' in text


def test_pages_have_breadcrumbs(client):
    response = client.get("/quote")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'class="breadcrumbs"' in text
    assert 'aria-current="page">Quote</span>' in text


def test_homepage_showcases_portfolio_content(client):
    response = client.get("/")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'name="description"' in text
    assert 'property="og:title"' in text
    assert 'rel="canonical"' in text
    assert "Codac with Ahmed" in text
    assert "@A7med-code" in text
    assert "Ahmed builds Flask apps that feel complete" in text
    assert "Live site pulse" in text
    assert "A website that does useful work." in text
    assert "Start with one useful action." in text
    assert "Generate a project blueprint" in text
    assert "Featured Work" in text
    assert "Portfolio Auth System" in text
    assert "https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=ah0349900%40gmail.com" in text
    assert "https://github.com/Ahmed7415" in text
    assert "https://www.youtube.com/channel/UCT0xlDQpWRaoBcnQccRV7HA" in text
    assert "https://www.facebook.com/profile.php?id=61590814408287" in text
    assert "https://wa.me/201015335063" in text
    assert "assets/showcase/site-demo.mp4" in text
    assert "assets/showcase/dashboard.png" in text
    assert "assets/showcase/quote-builder.png" in text
    assert "assets/showcase/github-repo.svg" in text


def test_security_headers_are_present(client):
    response = client.get("/")

    assert response.headers["X-Content-Type-Options"] == "nosniff"
    assert response.headers["X-Frame-Options"] == "SAMEORIGIN"
    assert response.headers["Referrer-Policy"] == "strict-origin-when-cross-origin"
    assert "camera=()" in response.headers["Permissions-Policy"]


def test_health_robots_and_sitemap(client):
    health = client.get("/healthz")
    assert health.status_code == 200
    assert health.get_json() == {"ok": True, "service": "Codac with Ahmed"}

    robots = client.get("/robots.txt")
    assert robots.status_code == 200
    assert "Sitemap: http://127.0.0.1:5000/sitemap.xml" in robots.get_data(as_text=True)

    sitemap = client.get("/sitemap.xml")
    text = sitemap.get_data(as_text=True)
    assert sitemap.status_code == 200
    assert "<urlset" in text
    assert "http://127.0.0.1:5000/services" not in text
    assert "http://127.0.0.1:5000/case-studies" not in text
    assert "http://127.0.0.1:5000/pages" in text
    assert "http://127.0.0.1:5000/quote" in text
    assert "http://127.0.0.1:5000/projects" in text


def test_contact_email_can_be_configured(app):
    app.config["CONTACT_EMAIL"] = "hello@ahmed.dev"
    client = app.test_client()

    response = client.get("/")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "https://mail.google.com/mail/?view=cm&amp;fs=1&amp;to=hello%40ahmed.dev" in text


def test_projects_page_reads_like_case_studies(client):
    response = client.get("/projects")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Selected Projects" in text
    assert "Mobile Portfolio Experience" in text
    assert "Project Quote Builder" in text
    assert "Admin Analytics Panel" in text
    assert "assets/showcase/mobile-home.png" in text
    assert "Role" in text
    assert "Impact" in text
    assert "https://github.com/Ahmed7415" in text
    assert "https://www.youtube.com/channel/UCT0xlDQpWRaoBcnQccRV7HA" in text


def test_case_study_detail_page_loads(client):
    response = client.get("/case-studies/smart-quote-builder")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Smart Quote Builder" in text
    assert "Challenge" in text
    assert "Solution" in text


def test_quote_builder_page_renders(client):
    response = client.get("/quote")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Project Quote Builder" in text
    assert "Email Ahmed This Quote" in text
    assert "Save To Client Portal" in text
    assert "Download Proposal PDF" in text
    assert "ML Success Prediction" in text
    assert "Build Roadmap" in text
    assert "Website Score Audit" in text
    assert "auditForm" in text
    assert "roadmapTimeline" in text
    assert "quoteForm" in text
    assert "portfolio" in text


def test_project_request_creates_admin_lead(client):
    response = client.post(
        "/request",
        data={
            "name": "Test Client",
            "email": "client@example.com",
            "project_type": "dashboard",
            "budget": "pro",
            "timeline": "normal",
            "message": "I need a dashboard with login, admin tools, reports, and project tracking.",
        },
        follow_redirects=True,
    )
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Project request saved" in text
    assert "lead score" in text
    assert "High-priority lead" in text or "Next step:" in text

    signup(client)
    admin = client.get("/admin")
    admin_text = admin.get_data(as_text=True)

    assert admin.status_code == 200
    assert "Project Requests" in admin_text
    assert "Test Client" in admin_text
    assert "client@example.com" in admin_text


def test_blueprint_studio_page_and_api(client):
    page = client.get("/blueprint")
    text = page.get_data(as_text=True)

    assert page.status_code == 200
    assert "Project Blueprint Studio" in text
    assert "Generate Blueprint" in text
    assert 'id="blueprintForm"' in text

    response = client.post(
        "/api/project-blueprint",
        json={
            "idea": "I need an online store with login, cart, product pages, admin reports, and order tracking.",
            "audience": "local shop customers",
            "goal": "sell products online",
        },
    )
    data = response.get_json()
    blueprint = data["blueprint"]

    assert response.status_code == 200
    assert data["ok"] is True
    assert blueprint["project_type"] == "Online store"
    assert "Cart / checkout" in blueprint["pages"]
    assert "Admin dashboard" in blueprint["features"]
    assert blueprint["score"] >= 50


def test_quote_proposal_pdf_downloads(client):
    response = client.get(
        "/quote/proposal.pdf?projectType=dashboard&pages=5&deadline=fast&budget=medium"
        "&features=auth&features=admin"
    )

    assert response.status_code == 200
    assert response.content_type == "application/pdf"
    assert response.data.startswith(b"%PDF")
    assert "attachment;" in response.headers["Content-Disposition"]
    assert "codac-dashboard-app-proposal.pdf" in response.headers["Content-Disposition"]


def test_project_prediction_api_returns_ml_result(client):
    response = client.post(
        "/api/project-prediction",
        json={
            "projectType": "dashboard",
            "pages": 5,
            "deadline": "fast",
            "budget": "medium",
            "features": ["auth", "admin", "database"],
        },
    )
    data = response.get_json()
    prediction = data["prediction"]

    assert response.status_code == 200
    assert data["ok"] is True
    assert prediction["package"] in {"Starter", "Pro", "Advanced"}
    assert 25 <= prediction["success_score"] <= 96
    assert prediction["risk"] in {"Low", "Medium", "High"}
    assert prediction["price_min"] < prediction["price_max"]
    assert prediction["days_min"] < prediction["days_max"]
    assert prediction["model_engine"] in {"NumPy linear regression", "scikit-learn Ridge"}
    assert prediction["advice"]


def test_logged_in_user_can_save_quote_to_client_portal(client):
    signup(client)
    login(client)

    prediction_response = client.post(
        "/api/project-prediction",
        json={
            "projectType": "dashboard",
            "pages": 5,
            "deadline": "normal",
            "budget": "high",
            "features": ["auth", "admin", "database"],
        },
    )
    prediction_id = prediction_response.get_json()["prediction_id"]

    save_response = client.post("/api/quotes/save", json={"prediction_id": prediction_id})
    assert save_response.status_code == 200
    assert save_response.get_json() == {"ok": True, "message": "Quote saved to your client portal."}

    dashboard = client.get("/dashboard")
    text = dashboard.get_data(as_text=True)
    assert "Saved Quotes" in text
    assert "Project Tracker" in text
    assert "Quote saved to your portal" in text
    assert "Dashboard" in text


def test_project_room_messages_files_and_approval(client):
    signup(client)
    login(client)

    prediction_response = client.post(
        "/api/project-prediction",
        json={
            "projectType": "business",
            "pages": 3,
            "deadline": "normal",
            "budget": "medium",
            "features": ["contact", "database"],
        },
    )
    prediction_id = prediction_response.get_json()["prediction_id"]
    client.post("/api/quotes/save", json={"prediction_id": prediction_id})

    dashboard = client.get("/dashboard")
    text = dashboard.get_data(as_text=True)
    assert "Open Project Room" in text

    room = client.get("/dashboard/projects/1")
    assert room.status_code == 200
    assert "Milestones" in room.get_data(as_text=True)

    client.post("/dashboard/projects/1/message", data={"body": "I need a booking section."})
    client.post(
        "/dashboard/projects/1/file",
        data={"label": "Brand logo", "file_url": "https://example.com/logo.png"},
    )
    client.post("/dashboard/projects/1/approve", follow_redirects=True)

    room = client.get("/dashboard/projects/1")
    text = room.get_data(as_text=True)
    assert "I need a booking section." in text
    assert "Brand logo" in text
    assert "Proposal Approved" in text


def test_admin_panel_requires_login(client):
    response = client.get("/admin", follow_redirects=True)
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Please login first" in text
    assert "Login" in text


def test_admin_panel_shows_ml_charts_and_recent_predictions(client):
    signup(client)
    login(client)

    client.post(
        "/api/project-prediction",
        json={
            "projectType": "store",
            "pages": 5,
            "deadline": "normal",
            "budget": "high",
            "features": ["contact", "database", "payments"],
        },
    )

    response = client.get("/admin")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Admin Panel" in text
    assert "Lead CRM" in text
    assert "Project Types" in text
    assert "Risk Levels" in text
    assert "Recent ML Predictions" in text
    assert "store" in text


def test_admin_panel_shows_website_traffic_and_login_counts(client):
    client.get("/")
    client.get("/quote")
    signup(client)

    response = client.get("/admin")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Website Visitors" in text
    assert "Page Views" in text
    assert "Successful Logins" in text
    assert "Top Pages" in text
    assert "Login Conversion" in text
    assert "Registered Users" in text
    assert "Traffic: Last 7 Days" in text
    assert "Download Analytics" in text


def test_admin_can_download_analytics_csv(client):
    client.get("/")
    signup(client)

    response = client.get("/admin/analytics.csv")

    assert response.status_code == 200
    assert response.mimetype == "text/csv"
    assert "attachment;" in response.headers["Content-Disposition"]
    assert response.get_data(as_text=True).startswith("event,page,user,created_at")


def test_non_admin_cannot_open_admin_panel(client):
    signup(client, username="owner", email="owner@example.com")
    client.get("/logout")
    signup(client, username="visitor", email="visitor@example.com")
    login(client, identity="visitor")

    response = client.get("/admin", follow_redirects=True)
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Admin access only" in text
    assert "Dashboard" in text


def test_signup_form_renders_csrf_field(client):
    response = client.get("/signup")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'name="_csrf_token"' in text


def test_social_auth_buttons_render_with_setup_state(client):
    response = client.get("/login")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "/auth/google" in text
    assert "/auth/facebook" in text
    assert "Google" in text
    assert "Facebook" in text
    assert "Install Authlib" in text or "Add the Google OAuth client ID and secret" in text


def test_unconfigured_social_login_redirects_to_login(client):
    response = client.get("/auth/google", follow_redirects=True)
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Google login is not configured yet" in text
    assert "Welcome back" in text


def test_malformed_google_oauth_config_is_not_enabled(tmp_path):
    database = tmp_path / "oauth.db"
    app = create_app(
        {
            "TESTING": True,
            "DATABASE": str(database),
            "SECRET_KEY": "test-secret",
            "CSRF_ENABLED": False,
            "GOOGLE_CLIENT_ID": "not-a-google-client-id",
            "GOOGLE_CLIENT_SECRET": "not-a-google-secret",
            "FACEBOOK_CLIENT_ID": "",
            "FACEBOOK_CLIENT_SECRET": "",
        }
    )

    client = app.test_client()
    response = client.get("/login")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'aria-disabled="true"' in text
    assert "Google OAuth client ID format looks wrong." in text


def test_signup_login_logout_flow(client):
    response = signup(client)
    text = response.get_data(as_text=True)
    assert response.status_code == 200
    assert "Dashboard" in text
    assert "Account created" in text

    response = client.get("/logout", follow_redirects=True)
    assert response.status_code == 200
    assert "Logged out successfully" in response.get_data(as_text=True)


def test_duplicate_signup_fails(client):
    signup(client)
    client.get("/logout")
    response = signup(client)
    assert "Username or email already exists" in response.get_data(as_text=True)


def test_invalid_signup_validation(client):
    response = signup(client, username="ab", email="not-an-email")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Username must be 3-30 characters" in text


def test_dashboard_requires_login(client):
    response = client.get("/dashboard", follow_redirects=True)
    text = response.get_data(as_text=True)
    assert response.status_code == 200
    assert "Please login first" in text
    assert "Login" in text


def test_stale_session_is_sent_to_login(client):
    with client.session_transaction() as sess:
        sess["user_id"] = 999999

    response = client.get("/dashboard", follow_redirects=True)
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert "Please login first" in text
    assert "Welcome back" in text


def test_profile_update(client):
    signup(client)
    login(client)

    response = client.post(
        "/profile",
        data={"username": "ahmed_new", "new_password": "", "confirm_new_password": ""},
        follow_redirects=True,
    )
    text = response.get_data(as_text=True)
    assert response.status_code == 200
    assert "Username updated" in text
    assert "ahmed_new" in text


def test_theme_api_updates_preference(client):
    signup(client)
    login(client)

    response = client.post("/api/theme", json={"theme": "dark"})

    assert response.status_code == 200
    assert response.get_json() == {"ok": True, "theme": "dark"}


def test_theme_api_rejects_invalid_value(client):
    signup(client)
    login(client)

    response = client.post("/api/theme", json={"theme": "neon"})

    assert response.status_code == 400
    assert response.get_json() == {"ok": False, "error": "Invalid theme."}


def test_secret_offer_reveals_package_for_valid_code(client):
    signup(client)
    login(client)

    response = client.post("/api/secret-offer", json={"code": "codac10"})
    data = response.get_json()

    assert response.status_code == 200
    assert data["ok"] is True
    assert data["offer"]["name"] == "Starter Website Package"
    assert data["offer"]["price"] == "$25"
    assert "3 page responsive website" in data["offer"]["includes"]


def test_secret_offer_rejects_invalid_code(client):
    signup(client)
    login(client)

    response = client.post("/api/secret-offer", json={"code": "wrong"})

    assert response.status_code == 400
    assert response.get_json() == {"ok": False, "error": "Invalid secret code."}


def test_first_time_user_dashboard_shows_onboarding(client):
    signup(client)
    login(client)

    response = client.get("/dashboard")
    text = response.get_data(as_text=True)

    assert response.status_code == 200
    assert 'id="onboardingTour"' in text
    assert 'data-onboarding="pending"' in text
    assert "First time setup" in text


def test_user_can_complete_onboarding(client):
    signup(client)
    login(client)

    response = client.post("/api/onboarding/complete", json={})
    assert response.status_code == 200
    assert response.get_json() == {"ok": True}

    response = client.get("/dashboard")
    text = response.get_data(as_text=True)
    assert 'id="onboardingTour"' not in text
    assert 'data-onboarding="done"' in text


def test_csrf_blocks_missing_token(tmp_path):
    database = tmp_path / "csrf.db"
    app = create_app(
        {
            "TESTING": True,
            "DATABASE": str(database),
            "SECRET_KEY": "test-secret",
            "CSRF_ENABLED": True,
        }
    )

    client = app.test_client()
    response = client.post(
        "/signup",
        data={
            "username": "csrf_user",
            "email": "csrf@example.com",
            "password": "password123",
            "confirm_password": "password123",
        },
    )
    assert response.status_code == 302
