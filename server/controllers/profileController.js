import User from "../auth/userModel.js";

// Get Profile
export const getProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select("-password");
    if (!user) return res.status(404).json({ error: "User not found" });
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

// Update Profile
export const updateProfile = async (req, res) => {
  try {
    const { profile } = req.body;
    
    // Using $set with dot notation to update nested fields without overwriting the whole object is tricky if we want to merge. 
    // But here we likely send the whole profile object or parts of it. 
    // Let's assume we want to merge.
    
    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $set: { profile } }, 
      { new: true, upsert: true }
    ).select("-password");
    
    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Update failed" });
  }
};

// Upload Resume
export const uploadResume = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "No file uploaded" });

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      {
        $set: {
          resume: {
            filename: req.file.originalname,
            path: req.file.path,
            uploadDate: new Date()
          }
        }
      },
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Upload failed" });
  }
};

// Apply for a Job
export const applyForJob = async (req, res) => {
  try {
    const { jobId, jobTitle, company, status } = req.body;

    if (!jobId || !jobTitle || !company) {
      return res.status(400).json({ error: "Missing job details" });
    }

    // Check if already applied
    const currentUser = await User.findById(req.user.userId);
    const alreadyApplied = currentUser.applications.some(app => app.jobId === jobId);

    if (alreadyApplied) {
      return res.status(400).json({ error: "Already applied to this job" });
    }

    const newApplication = {
      jobId,
      status: status || 'applied',
      appliedAt: new Date()
    };

    const user = await User.findByIdAndUpdate(
      req.user.userId,
      { $push: { applications: newApplication } },
      { new: true }
    ).select("-password");

    res.json(user);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Application failed" });
  }
};
