import mongoose from "mongoose";

const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, );

    await mongoose.connection.db.admin().command({ ping: 1 });
    console.log("Database connected ✅");
  } catch (error) {
    console.log(error);
  }
};

export default connectDb;
