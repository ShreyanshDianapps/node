const mongoose = require('mongoose');



// 🔹 Subject Schema
const subjectSchema = new mongoose.Schema(
  {
    subjectName: {
      type: String,
      required: true,
      trim: true
    },
    subjectCode: {
      type: String,
      required: true,
      trim: true
    },
    subjectDescription: {
      type: String,
      required: true,
      trim: true
    }
  },
  { _id: false } // 👈 prevents extra _id for each subject
);

// 🔹 Profile Schema
const profileSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true // 👈 one profile per user
    },

    class: {
      type: String,
      required: true,
      trim: true
    },

    section: {
      type: String,
      required: true,
      trim: true
    },

    optInSubjects: {
      type: [subjectSchema],
      required: true
    },

    rollNumber: {
      type: String,
      required: true,
      trim: true
    },

    address: {
      type: String,
      required: true,
      trim: true
    }
  },
  {
    timestamps: true // 👈 automatically adds createdAt & updatedAt
  }
);

module.exports = mongoose.model('Profile', profileSchema);