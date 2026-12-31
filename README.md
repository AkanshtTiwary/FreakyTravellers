# FreakyTravellers

[Open the live trip planner](https://freaky-travellers.vercel.app/)

Plan a trip around a budget. Enter an origin, destination and spending limit to request an itinerary or compare minimum fares. Signed-in users can save plans and view booking records.

![Trip search with cities, budget and travellers](docs/freaky-hero.jpg)

[Feature screen](docs/freaky-features.png)

## Architecture

The Next.js client calls the Express API in `server/`. MongoDB stores plans and bookings. The server includes budget allocation, optional AI itinerary providers and Razorpay order and verification handlers. The [Compose prototype](MICROSERVICES.md) still has stub endpoints.

## Local setup

Start MongoDB and use Node.js 22.12+ with npm. From the repository root, run these in separate terminals.

```sh
cd server && npm install && cp -n .env.example .env
# Set JWT_SECRET in server/.env before starting.
npm run dev
```

```sh
cd client && npm install && cp -n .env.example .env.local
npm run dev
```

Visit [localhost:3000](http://localhost:3000) and check [API health](http://localhost:5000/api/health). Configure the relevant mail, Google, travel and payment credentials only for the integrations you use.

| Method | Path | Purpose |
| --- | --- | --- |
| POST | `/api/travel/plan` | Send JSON with `source`, `destination` and `budget` |
| POST | `/api/travel/minimum-fare` | Request a low-fare plan |
| GET | `/api/travel/history` | View saved history with a token |
| POST | `/api/payments/create-order` | Start a payment with a token |

The railway parser adapts [AniCrad’s indian-rail-api](https://github.com/AniCrad/indian-rail-api). [MIT notice](docs/railway-LICENSE.txt).
