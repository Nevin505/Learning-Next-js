import mongoose from "mongoose";

//   Schema
const newsLetterSubscriber = new mongoose.Schema({
  email: {
    type: String,
    required: true,
  },
});
export const NewsLetterModel =
  mongoose.models.new || mongoose.model("new", newsLetterSubscriber);

const commentSchema = new mongoose.Schema({
  eventId: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  text: {
    type: String,
    required: true,
  },
});
export const CommentModel =
  mongoose.models.comment || mongoose.model("comment", commentSchema);
