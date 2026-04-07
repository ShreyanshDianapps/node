const mongoose = require('mongoose');

// 🔹 Question Schema
const questionSchema = new mongoose.Schema(
  {
    questionText: {
      type: String,
      required: true,
      trim: true
    },

    topic: {
      type: String,
      required: true,
      trim: true
    },

    type: {
      type: String,
      enum: ['MCQ', 'SUBJECTIVE'],
      default: 'MCQ'
    },

    options: {
      type: [String], // 👈 fixed
      validate: {
        validator: function (val) {
          // options required only for MCQ
          if (this.type === 'MCQ') {
            return val && val.length >= 2;
          }
          return true;
        },
        message: 'MCQ must have at least 2 options'
      }
    },

    correctAnswer: {
      type: String,
      required: function () {
        return this.type === 'MCQ';
      }
    },

    marks: {
      type: Number,
      required: true,
      min: 0
    }
  },
  { _id: true }
);

// 🔹 Exam Schema
const examSchema = new mongoose.Schema(
  {
    examName: {
      type: String,
      required: true,
      trim: true
    },

    teacherId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },

    examDate: {
      type: Date,
      required: true
    },

    examDuration: {
      type: Number, // in minutes
      required: true
    },

    examQuestions: {
      type: [questionSchema],
      required: true,
      validate: {
        validator: function (val) {
          return val.length > 0;
        },
        message: 'At least one question is required'
      }
    },

    totalMarks: {
      type: Number,
      default: function () {
        return this.examQuestions.reduce((sum, q) => sum + q.marks, 0);
      }
    },

    examStatus: {
      type: String,
      enum: ['DRAFT', 'PUBLISHED', 'COMPLETED'],
      default: 'DRAFT'
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model('Exam', examSchema);