# AGENTS.md

## Project overview

This repository is a Flask portfolio and account system for **Codac with Ahmed**. It uses:

- Flask app factory in `app.py`
- Blueprints in `routes/`
- SQLite models in `models/`
- Service-layer logic in `services/`
- Jinja templates in `templates/`
- Vanilla CSS and JavaScript in `static/styles.css` and `static/script.js`
- Pytest tests in `tests/`

The main product goal is a polished personal portfolio/business site with a quote builder, project showcase, account dashboard, admin project tools, authentication, OAuth hooks, light/dark theme support, and responsive mobile behavior.

## Primary objective for this codebase

When asked to improve the website, focus on three outcomes:

1. **Organize every page into reusable Jinja templates/partials.**
2. **Choose and apply the best layout for the website.**
3. **Add stronger visual styling without breaking existing Flask behavior or tests.**

Treat this as a careful refactor plus design upgrade, not a rewrite.

## Files and directories to ignore

Do not read, modify, commit, or use these as source material unless explicitly instructed:

- `.venv/`, `venv/`, `env/`
- `.pytest_cache/`, `__pycache__/`, `*.pyc`
- `.env`
- `instance/*.db`, `instance/*.sqlite`, database backups
- `*.log`
- `static.rar`, `templates.rar`
- `.git/`
- generated build/cache folders

Use `.env.example`, `requirements.txt`, application source files, templates, static assets, and tests as the source of truth.

## Security and privacy rules

- Never expose values from `.env` or local database files.
- Do not add real secrets, API keys, OAuth credentials, passwords, or private contact data.
- Keep CSRF protection intact for all mutating routes.
- Preserve security headers installed in `app.py`.
- Keep password hashing and authentication logic inside the service/model layers.
- Ask before adding new production dependencies.
- Do not weaken login lockout, session, admin, or protected-route behavior.

## Current application structure

Important files:

- `app.py` — app factory, config loading, CSRF, template context, security headers, health/robots/sitemap handlers.
- `routes/page_routes.py` — public pages: home, about, pages directory, quote, pricing, testimonials, case studies, projects.
- `routes/auth_routes.py` — signup, login, logout, OAuth routes.
- `routes/user_routes.py` — dashboard, profile, project room, saved quotes, onboarding, project actions.
- `routes/admin_routes.py` — admin dashboard and project room actions.
- `models/quote_model.py` — quote prediction persistence plus case study/pricing/testimonial data.
- `services/project_ml_service.py` — quote builder prediction logic.
- `services/proposal_service.py` — quote proposal PDF generation.
- `templates/base.html` — current global shell: head, header, nav, mobile menu, breadcrumbs, flashes, footer, scripts.
- `templates/_social_auth.html` — reusable social login block.
- `static/styles.css` — current global CSS.
- `static/script.js` — theme toggle, menus, quote builder, dashboard interactions, and UI behavior.
- `tests/test_app.py` — expected behavior and regression coverage.

## Required commands

Use these commands from the repository root.

Install dependencies:

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
```

Run the app locally:

```powershell
python app.py
```

Run tests:

```powershell
python -m pytest
```

Before finishing any code-changing task, run:

```powershell
python -m pytest
```

If tests cannot run because the environment is missing dependencies, report that clearly and list the exact command needed.

## Template refactor rules

The project already uses Jinja inheritance. Preserve that pattern.

### Keep route behavior stable

- Do not rename public URLs.
- Do not remove existing endpoints.
- If moving a template into a subfolder, update every matching `render_template(...)` call.
- Prefer extracting partials first instead of moving route-level template files.
- Preserve all strings that tests assert unless the tests are intentionally updated for a requested behavior change.

### Recommended template layout

Use this organization when refactoring templates:

```text
templates/
  base.html
  layouts/
    _public_shell.html
    _auth_shell.html
    _dashboard_shell.html
  partials/
    _head_meta.html
    _header.html
    _desktop_nav.html
    _mobile_menu.html
    _breadcrumbs.html
    _flash_messages.html
    _footer.html
    _page_hero.html
    _cta_band.html
    _social_auth.html
    _card.html
    _project_card.html
    _case_study_card.html
    _pricing_card.html
    _testimonial_card.html
    _metric_card.html
    _form_field.html
  sections/
    home/
      _hero.html
      _services.html
      _featured_work.html
      _workflow.html
      _faq.html
    quote/
      _project_type.html
      _controls.html
      _features.html
      _prediction_panel.html
      _recommended_stack.html
    dashboard/
      _summary.html
      _saved_quotes.html
      _project_tracker.html
      _notifications.html
```

This structure is a target pattern. Introduce it gradually and avoid over-fragmenting tiny templates.

### Page-level guidance

Use `base.html` as the stable global shell. Extract repeated UI from it into partials.

- `index.html`: marketing/portfolio landing page with hero, services/value cards, featured projects, workflow, FAQ, and final CTA.
- `about.html`: personal story, skills, credibility, and CTA.
- `pages.html`: organized directory of all useful site pages and recommended user flow.
- `pricing.html`: package cards using a reusable pricing-card partial.
- `projects.html`: portfolio/case-study grid using a reusable project-card partial.
- `case_studies.html`: collection grid using reusable case-study cards.
- `case_study_detail.html`: detail layout with challenge, solution, result, and CTA.
- `testimonials.html`: testimonial cards with proof-focused styling.
- `quote.html`: two-column quote-builder layout with form on the left and prediction/result panel on the right.
- `login.html` and `signup.html`: shared auth-card layout and shared social-auth partial.
- `dashboard.html`: app-style dashboard layout with summary metrics, saved quotes, tracker, notifications, and quick links.
- `profile.html` and `settings.html`: compact account-management layout.
- `admin.html`: admin CRM/dashboard layout with metrics, lead table/kanban sections, and project status cards.
- `project_room.html`: client/admin project workspace layout with milestones, messages, files, and approval actions.
- `404.html`: helpful error page with route back to main pages.
- `blank.html`: keep minimal unless a real purpose is requested.

## Best layout decision

Use a **modern portfolio + SaaS conversion layout** for public pages and a **compact app-dashboard layout** for authenticated pages.

### Public website layout

Use this structure:

1. Fixed responsive header
2. Hero section with clear value statement
3. Social proof or trust strip
4. Services/value cards
5. Featured work/case studies
6. Quote/pricing CTA
7. FAQ or process section
8. Footer with contact links

Public pages should guide visitors toward these actions:

- view projects
- request a quote
- contact Ahmed
- sign up or log in when useful

### Authenticated layout

Use this structure:

1. Same brand header for consistency
2. Dashboard cards and quick actions
3. Clear content hierarchy
4. Project status and message panels
5. Minimal visual clutter
6. Mobile-first stacked layout

Authenticated pages should feel like a simple client portal, not a separate unrelated app.

## Styling direction

Keep the existing design-token approach with CSS custom properties. Improve it instead of replacing it.

### Visual style

Use a clean, modern, high-trust style:

- soft gradient page background
- white/dark elevated cards
- strong rounded corners
- consistent shadows
- blue primary accent
- green success accent
- subtle cyan/violet/pink supporting accents
- clear typography hierarchy
- large readable spacing
- crisp CTA buttons
- responsive card grids

### CSS organization

Organize `static/styles.css` into clearly labeled sections:

```css
/* 1. Design tokens */
/* 2. Reset and base elements */
/* 3. Layout utilities */
/* 4. Header and navigation */
/* 5. Buttons and forms */
/* 6. Cards and reusable components */
/* 7. Public page sections */
/* 8. Quote builder */
/* 9. Auth pages */
/* 10. Dashboard/client portal */
/* 11. Admin pages */
/* 12. Footer */
/* 13. Responsive rules */
/* 14. Motion and accessibility */
```

Do not introduce a CSS framework unless explicitly requested.

### CSS rules

- Prefer reusable classes over page-specific one-off selectors.
- Keep naming consistent with the existing BEM-like pattern, for example `header__inner`, `quoteGroup__head`, `mobileMenu__panel`.
- Keep all pages responsive down to 320px width.
- Preserve dark theme support through `html[data-theme="dark"]`.
- Use CSS variables for colors, radius, shadows, and spacing.
- Avoid hard-coded colors outside the token section unless there is a specific reason.
- Do not hide focus outlines. Improve them when needed.
- Respect `prefers-reduced-motion`.

## JavaScript rules

`static/script.js` controls multiple pages. Keep all behavior defensive:

- Always check that an element exists before using it.
- Do not create global variables.
- Keep code inside the existing IIFE pattern or equivalent.
- Preserve theme toggle behavior.
- Preserve mobile menu open/close behavior.
- Preserve quote builder prediction and proposal behavior.
- Preserve dashboard/project-room interactions.
- Avoid adding heavy frontend dependencies.

## Accessibility requirements

Every visual/layout change must preserve or improve accessibility.

- Use semantic landmarks: `header`, `nav`, `main`, `section`, `footer`.
- Keep one clear `<h1>` per page.
- Use meaningful link/button labels.
- Add `aria-label` only when visible text is insufficient.
- Maintain keyboard access for menus, dropdowns, buttons, and forms.
- Ensure focus states are visible.
- Keep color contrast readable in light and dark themes.
- Use descriptive image `alt` text when images convey meaning; use empty `alt=""` for decorative images.

## SEO requirements

Preserve and improve current SEO behavior:

- Keep page titles and descriptions.
- Keep canonical links.
- Keep Open Graph and Twitter meta tags.
- Keep `robots.txt`, `/healthz`, and `/sitemap.xml` behavior.
- Do not add hidden keyword stuffing.
- Make headings human-readable and page-specific.

## Test-sensitive behavior to preserve

The test suite currently checks for these behaviors. Preserve them unless explicitly asked to change tests:

- Public pages load: `/`, `/about`, `/pages`, `/pricing`, `/quote`, `/projects`, `/testimonials`, `/case-studies`.
- `/services` redirects to `/about`.
- The main navigation does not show a top-level `Services` link.
- Navigation includes `Pricing`, `Quote`, `Projects`, and `All Pages`.
- Logged-in dashboard menus link to `/pages`.
- Pages have breadcrumbs, including Quote.
- Homepage contains portfolio identity and contact/social links.
- Security headers are present.
- `/healthz`, `/robots.txt`, and `/sitemap.xml` work.
- Projects page reads like case studies.
- Quote builder, proposal PDF, saved quotes, dashboard, auth, CSRF, theme, profile, and admin behaviors remain covered by tests.

## Refactor workflow

Follow this sequence for design/template work:

1. Inspect current route templates, CSS classes, and tests.
2. Identify repeated UI blocks.
3. Extract repeated blocks into partials without changing visuals.
4. Run tests.
5. Apply layout improvements page by page.
6. Run tests after meaningful groups of changes.
7. Improve CSS organization and design tokens.
8. Verify mobile menu, dropdowns, theme toggle, auth forms, quote builder, dashboard, and admin pages manually where possible.
9. Run the full test suite before final response.

## Implementation priorities

When the user asks to organize pages and improve design, prioritize in this order:

1. `base.html` cleanup into partials.
2. Shared public page hero and CTA components.
3. Shared card components for projects, pricing, testimonials, case studies, dashboard metrics.
4. Public layout polish for home, about, projects, quote, and pricing.
5. Auth page polish for login/signup/profile/settings.
6. Dashboard/admin polish.
7. CSS cleanup and responsive improvements.
8. Small JavaScript improvements only when required by layout or accessibility.

## Content rules

- Keep the site identity as **Codac with Ahmed** unless the user requests a rename.
- Keep Ahmed’s existing project/contact/social content unless the user requests content edits.
- Do not invent fake clients, fake testimonials, fake certifications, or fake metrics.
- If adding placeholder content is unavoidable, label it clearly and ask the user to replace it.
- Prefer improving layout around existing content over adding unsupported claims.

## Dependency policy

Current dependencies are listed in `requirements.txt`. Do not add new packages for visual styling. Use plain CSS and vanilla JavaScript.

Ask before adding dependencies for:

- CSS frameworks
- icon libraries
- frontend build tools
- PDF libraries
- authentication libraries
- database/ORM tools
- deployment tools

## Database rules

- Do not edit local SQLite database files directly.
- Do not commit `instance/*.db`.
- If schema changes are needed, implement safe initialization/migration logic in `models/db.py`.
- Preserve compatibility with tests that use temporary test databases.

## Final response requirements for Codex

When finishing work, report:

- files changed
- layout/template structure created
- style improvements made
- tests run and result
- any skipped checks with reasons
- any follow-up recommendations

Do not claim tests passed unless they actually ran successfully.
