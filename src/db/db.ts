import mongoose from 'mongoose';

export const Connectdb = async () => {
   try {
       await mongoose.connect('mongodb://127.0.0.1:27017/productTracker');
       console.log("db connected");
   } catch (error) {
     console.log(error)
   }
}