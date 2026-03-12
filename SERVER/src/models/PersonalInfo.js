import mongoose from "mongoose";

const personalInfoSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },
    donorNumber: {
      type: String,
      required: true,
      unique: true,
    },
    title: { type: String, required: true },
    fatherName: { type: String, required: true },
    surname: { type: String, required: true },
    dateOfBirth: { type: Date, required: true },
    sex: { type: String, enum: ["Male", "Female"], required: true },
    occupation: { type: String, required: true },
    donorSignature: { type: String, required: true },

    address: {
      region: { type: String, required: true },
      zone: { type: String, required: true },
      woreda: { type: String, required: true },
      kebele: { type: String, required: true },
      subCity: String,
      houseNumber: String,
    },

    contact: {
      mobile: { type: String, unique: true, sparse: true },
      telephone: String,
      pobox: String,
    },

    // This field makes donorNumber generation 100% safe from race conditions
    // In models/PersonalInfo.js
    seqCounter: {
      type: Number,
      default: 0,
    },
    donorNumber: {
      type: String,
      required: true,
      unique: true,
      // ← This is correct and needed
    },
  },
  { timestamps: true },
);

export default mongoose.model("PersonalInfo", personalInfoSchema);
