# 📺 Seriesly

Seriesly is a **Next.js**-based TV Shows listing app that allows users to explore, filter, and manage their favorite shows. Users can add shows to their watchlist, sort by rating or release date, and authenticate securely via **NextAuth**.

## Link

- https://seriesly-one.vercel.app

## 🚀 Features

- 🧾 Browse trending and popular TV shows from [TMDB](https://www.themoviedb.org/)
- 🔍 Filter shows by rating and sort by release date or popularity
- 🧑‍💻 User authentication using **NextAuth.js**
- ❤️ Add/remove shows from your personal watchlist
- ☁️ MongoDB integration with **Mongoose**
- 🌐 Fully deployed on **Vercel**

---

## 🛠️ Tech Stack

| Category       | Technology                |
| -------------- | ------------------------- |
| Frontend       | Next.js 15, React 19      |
| Backend        | Next.js API Routes        |
| Database       | MongoDB (via Mongoose)    |
| Authentication | NextAuth.js               |
| API            | TMDB (The Movie Database) |
| Deployment     | Vercel                    |

---

## ⚙️ Environment Variables

Create a `.env.local` file in the project root and add the following values:

```bash
MONGODB_URI=mongodb://localhost:27017/seriesly
NEXTAUTH_SECRET=fghfg/SlppXJ6VIcSBa0m7hHNKBj1+jQ=
TMDB_API_KEY=sdfsdfsdfsd
```

When deploying to **Vercel**, set these values in your project’s environment settings.

---

## 🧩 Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/yourusername/seriesly.git
cd seriesly
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Add environment variables

Create a `.env.local` file and configure it as shown above.

### 4️⃣ Run the development server

```bash
npm run dev
```

Now visit 👉 [http://localhost:3000](http://localhost:3000)

---

## 🌍 Deployment

This app is optimized for **Vercel** deployment.

1. Push your code to GitHub.
2. Import the repo into [Vercel](https://vercel.com/).
3. Add the required environment variables in your Vercel project settings.
4. Deploy — and you’re live!

---

## 🧠 Project Structure

```
seriesly/
├── components/
│   ├── Showlist.jsx
│   ├── Showcard.jsx
│   ├── FilterGroup.jsx
├── pages/
│   ├── api/
│   │   ├── shows.js
│   │   ├── watchlist.js
│   └── index.js
├── models/
│   └── User.js
├── utils/
│   └── db.js
├── .env.local
├── package.json
└── README.md
```

---

## 🧑‍💻 Example Component

Here’s how the **Showlist** component works:

- Fetches data from `/api/shows` (which calls the TMDB API)
- Supports filtering by rating and sorting
- Uses **NextAuth** session to fetch a user’s watchlist
- Uses Lodash for sorting utilities

---

## 🗄️ Database

- **MongoDB Atlas** is used in production
- **Local MongoDB** can be used for development
- Connection handled via `MONGODB_URI`

---

## 🔒 Authentication

Authentication is powered by **NextAuth.js**, integrated with MongoDB via the **@next-auth/mongodb-adapter**.

Supports:

- Email/password sign-in
- Secure session handling with JWT
- Persistent watchlist per user

---

## 🧰 Scripts

| Command         | Description                  |
| --------------- | ---------------------------- |
| `npm run dev`   | Start the development server |
| `npm run build` | Build the app for production |
| `npm run start` | Start the production server  |

---

## 📦 Dependencies

See `package.json` for the complete list, but major ones include:

- `next` – React framework
- `next-auth` – Authentication
- `mongoose` – MongoDB ORM
- `lodash` – Utilities
- `bcryptjs` – Password hashing

---

## 🧾 License

This project is licensed under the **MIT License**.

---

Made with ❤️ by the Seriesly Team.
