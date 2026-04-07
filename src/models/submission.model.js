const mongoose = require('mongoose');

// 🔹 Answer Schema
const answerSchema = new mongoose.Schema(
  {
    questionId: {
      type: mongoose.Schema.Types.ObjectId,
      required: true
    },

    selectedOption: {
      type: String // for MCQ
    },

    answerText: {
      type: String // for subjective
    },

    isCorrect: {
      type: Boolean,
      default: null // null for subjective
    },

    marksAwarded: {
      type: Number,
      default: 0
    }
  },
  { _id: false }
);

// 🔹 Submission Schema
const submissionSchema = new mongoose.Schema(
  {
    studentId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    // 🔥 Snapshot (VERY IMPORTANT)
    questionsSnapshot: {
      type: Array, // copy of examQuestions
      required: true
    },

    answers: {
      type: [answerSchema],
      default: []
    },

    score: {
      type: Number,
      default: 0
    },


    status: {
      type: String,
      enum: ['IN_PROGRESS', 'SUBMITTED', 'AUTO_SUBMITTED'],
      default: 'IN_PROGRESS'
    },

    startedAt: {
      type: Date,
      default: Date.now
    },

    submittedAt: {
      type: Date
    },

    timeSpent: {
      type: Number // in seconds
    }
  },
  {
    timestamps: true
  }
);

// 🔥 Prevent multiple attempts (if needed)
submissionSchema.index(
  { studentId: 1, examId: 1 },
  { unique: true }
);

module.exports = mongoose.model('Submission', submissionSchema);