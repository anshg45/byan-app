import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true
    },

    password: { type: String }, // Optional for Google Auth users

    googleId: { type: String, unique: true, sparse: true },

    // Profile Details
    profile: {
      location: { type: String, default: "" },
      phone: { type: String, default: "" },
      linkedin: { type: String, default: "" },
      github: { type: String, default: "" },
      portfolio: { type: String, default: "" },
      skills: [{ type: String }],
      education: [
        {
          institution: String,
          degree: String,
          startYear: String,
          endYear: String,
          grade: String
        }
      ],
      experience: [
        {
          role: String,
          company: String,
          duration: String,
          description: String
        }
      ]
    },

    // Resume File
    resume: {
      filename: String,
      path: String,
      uploadDate: Date
    },

    // Job interactions
    savedJobs: [{ type: String }], // Array of Job IDs
    applications: [
      {
        jobId: String,
        status: { type: String, enum: ['applied', 'viewed', 'shortlisted', 'rejected'], default: 'applied' },
        appliedAt: { type: Date, default: Date.now }
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);