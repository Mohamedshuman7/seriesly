import { getServerSession } from "next-auth";
import { authOptions } from "../auth/[...nextauth]";
import clientPromise from "../../../lib/mongodb";

export default async function handler(req, res) {
  const session = await getServerSession(req, res, authOptions);
  if (!session) return res.status(401).json({ message: "Not authenticated" });

  const client = await clientPromise;
  const db = client.db();
  const collection = db.collection("watchlists");

  const userId = session.user.email || session.user.name;

  try {
    switch (req.method) {
      case "GET": {
        const userWatchlist = await collection.findOne({ userId });
        return res.status(200).json(userWatchlist?.shows || []);
      }

      case "POST": {
        const show = req.body;

        if (!show || !show.id) {
          return res
            .status(400)
            .json({ message: "Show object missing or invalid" });
        }

        await collection.updateOne(
          { userId },
          { $addToSet: { shows: show } }, // prevent duplicates
          { upsert: true }
        );

        const updated = await collection.findOne({ userId });
        return res
          .status(200)
          .json({ success: true, watchlist: updated.shows });
      }

      default:
        res.setHeader("Allow", ["GET", "POST"]);
        return res.status(405).end(`Method ${req.method} Not Allowed`);
    }
  } catch (error) {
    console.error("Watchlist API error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
