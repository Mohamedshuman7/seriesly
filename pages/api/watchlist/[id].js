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
    if (req.method === "DELETE") {
      const showId = parseInt(req.query.id);

      if (!showId) {
        return res.status(400).json({ message: "Show ID is required" });
      }

      await collection.updateOne(
        { userId },
        { $pull: { shows: { id: showId } } }
      );

      return res.status(200).json({ success: true });
    }

    res.setHeader("Allow", ["DELETE"]);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  } catch (error) {
    console.error("Watchlist [id] API error:", error);
    return res.status(500).json({ message: "Internal server error" });
  }
}
