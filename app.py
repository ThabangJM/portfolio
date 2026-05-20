from flask import Flask, render_template, request, jsonify, send_file
from flask_compress import Compress
import os, io

app = Flask(__name__)
Compress(app)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/contact", methods=["POST"])
def contact():
    data = request.get_json()
    name = data.get("name", "").strip()
    email = data.get("email", "").strip()
    message = data.get("message", "").strip()

    if not name or not email or not message:
        return jsonify({"success": False, "error": "All fields are required."}), 400

    # TODO: integrate email sending (e.g. Flask-Mail or SendGrid)
    print(f"[Contact] From: {name} <{email}> — {message}")
    return jsonify({"success": True, "message": "Message received! I'll get back to you soon."})


@app.route("/download-cv")
def download_cv():
    from playwright.sync_api import sync_playwright
    cv_path = os.path.join(app.root_path, "static", "cv.html")
    with open(cv_path, "r", encoding="utf-8") as f:
        html_content = f.read()
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page()
        page.emulate_media(media="print")
        page.set_content(html_content, wait_until="networkidle")
        pdf_bytes = page.pdf(
            format="A4",
            print_background=True,
            prefer_css_page_size=True,
            margin={"top": "0", "right": "0", "bottom": "0", "left": "0"},
        )
        browser.close()
    return send_file(
        io.BytesIO(pdf_bytes),
        mimetype="application/pdf",
        as_attachment=True,
        download_name="Thabang_Mulaudzi_CV.pdf"
    )


@app.route("/robots.txt")
def robots():
    return app.send_static_file("robots.txt")


@app.route("/sitemap.xml")
def sitemap():
    resp = app.send_static_file("sitemap.xml")
    resp.headers["Content-Type"] = "application/xml"
    return resp


@app.errorhandler(404)
def page_not_found(e):
    return render_template("404.html"), 404


if __name__ == "__main__":
    app.run(debug=True, use_reloader=False)
