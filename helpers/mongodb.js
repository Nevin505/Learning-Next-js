import mongoose from "mongoose";

const MONGODB_URI = "mongod b url";

export const connectDb = async () => {
  if (mongoose.connections[0].readyState) {
    // Already connected
    return;
  }
  // Connect if not already connected
  await mongoose.connect(MONGODB_URI);
};
