import { connectDb } from "../../helpers/mongodb";
import { NewsLetterModel } from "../../helpers/schema";

export default async function subscribe(req, res) {
  if (req.method === "POST") {
    const { email } = req.body;
    if (!email.includes("@") || !email) {
      return res.json({ message: "Invalid User REquest" }).status(422);
    }
    try {
      await connectDb();
      const subscriber = new NewsLetterModel({ email: email });
      const response = await subscriber.save();
      console.log("the connect");
      console.log("the response", response);
      res.json({ message: "Subscription was Added" });
    } catch (error) {
      console.log("therrr", error);
      res.status(500).json({ message: "Failed to subscribe" });
    }

    console.log("the email", email);
  }
}
