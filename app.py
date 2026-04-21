  
from flask import Flask, jsonify, render_template, request
import string
import secrets

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


def calculate_strength(pwd, symbols_available):
    score = 0
    length = len(pwd)

    # length
    if length >= 10: score += 1
    if length >= 14: score += 1
    if length >= 18: score += 1

    # variety characters
    if any(c.islower() for c in pwd): score += 1
    if any(c.isupper() for c in pwd): score += 1
    if any(c.isdigit() for c in pwd): score += 1
    if any(c in symbols_available for c in pwd): score += 2 

    if score <= 3:
        return "weak"
    elif score <= 4:
        return "medium"
    elif score <= 6:
        return "strong"
    else:
        return "very_strong"


@app.route("/api/password")
def password():
    # parameters
    symbols = request.args.get("symbols", "")

    try:
        length = int(request.args.get("length", 12))
    except ValueError:
        length = 12

    # limits
    length = max(8, min(length, 24))

    # fixed base
    base_chars = string.ascii_letters + string.digits

    all_chars = base_chars + symbols

    if not all_chars:
        return jsonify({"error": "No hay caracteres disponibles"}), 400

    # safe generation
    pwd = "".join(secrets.choice(all_chars) for _ in range(length))

    # strength UI
    strength = calculate_strength(pwd, symbols)


    return jsonify({
        "password": pwd,
        "length": length,
        "strength": strength
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000, debug=False)