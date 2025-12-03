import { connectDb } from "../../../helpers/mongodb";
import { CommentModel } from "../../../helpers/schema";

export default async function addComments(req, res) {
  const { eventId } = req.query;
  console.log("comimgerrrr");
  try {
    const reponse = await connectDb();
    if (req.method === "POST") {
      const { commentData } = req.body;
      if (
        !commentData.email ||
        !commentData.email.includes("@") ||
        !commentData.name ||
        !commentData.name.trim() ||
        !commentData.text ||
        !commentData.text.trim()
      ) {
        return res.json({ message: "Invalid Request" }).status(422);
      }
      console.log("yyyy");
      console.log(commentData);
      const comments = new CommentModel({ ...commentData, eventId });
      const response = await comments.save();
      return res.json({ message: "Added" });
    } else {
      console.log("fetched", eventId);
      const data = await CommentModel.find({ eventId: eventId });
      return res.json({ data: data });
    }
  } catch (error) {
    console.log("the error", error);
  }
}
