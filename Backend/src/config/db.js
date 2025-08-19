// import mongoose from "mongoose";
// export const connectDB = async ()=>{
//   try{
//     await mongoose.connect(process.env.MONGO_URI);
//     console.log('Mongodb connected succesfully');
//   }
  
//   catch(error){
//     console.error('mongodb connection failed',error);
//     process.exit (1);
//   };
// };

import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};
