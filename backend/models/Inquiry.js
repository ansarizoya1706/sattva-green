import mongoose from "mongoose";

const inquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 },
  phone: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, trim: true, maxlength: 100 },
  message: { type: String, required: true, maxlength: 1000 }
}, { timestamps: true });

export default mongoose.model("Inquiry", inquirySchema);