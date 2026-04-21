# KeyAu - Password Generator

A fast, minimal and customizable password generator built with Flask.

## Features

- Secure password generation using Python `secrets`
- Custom symbol selection
- Adjustable password length (8–24)
- Strength indicator (weak → very strong)
- Copy to clipboard (mobile compatible)
- Smooth UI animations
- Fully responsive design

## Tech Stack

- Backend: Python (Flask)
- Frontend: HTML, CSS, JavaScript
- Deployment: Render

## Live Demo

https://keyau.onrender.com

## How to run locally

```bash
git clone https://github.com/your-username/keyau.git
cd keyau

python -m venv venv
source venv/bin/activate   # Linux / Mac
venv\Scripts\activate      # Windows

pip install -r requirements.txt
python app.py


## API

GET/api/password

parameters:

symbols - optional characters (!@#$_)
length - password lenght (8-24)

response:

{
  "password": "A9$dK2!pLx",
  "length": 12,
  "strength": "strong"
}

## Notes

- Passwords are generated securely using secrets.choice
- No data is stored
- Designed with simplicity and usability in mind


Test local:
http://127.0.0.1:5000
