# Best Cars Dealership - Full Stack Capstone

**Project name:** Best Cars Dealership (Full Stack Developer Capstone)

A dealership review app built with:
- **Django** (users, car makes/models, admin, proxy APIs)
- **React** (Login, Register, Dealers, Dealer details, Post Review)
- **Express + MongoDB** (dealers and reviews database service, port 3030)
- **Flask** (sentiment analyzer microservice, port 5050)

## Run locally
```bash
# 1. Express + Mongo
cd server/database && docker-compose up -d        # API on :3030

# 2. Sentiment service
cd server/djangoapp/microservices && pip install -r requirements.txt && python app.py   # :5050

# 3. React build
cd server/frontend && npm install && npm run build

# 4. Django
cd server && pip install -r requirements.txt
python manage.py makemigrations && python manage.py migrate
python manage.py createsuperuser        # use username: root
python manage.py runserver              # http://localhost:8000
```

## Main URLs
| URL | Page |
|---|---|
| /  | Home |
| /about , /contact | About Us, Contact Us |
| /login , /register | Auth pages |
| /dealers | All dealers (filter by state) |
| /dealer/<id> | Dealer details + reviews |
| /postreview/<id> | Post a review |
| /admin | Django admin |
