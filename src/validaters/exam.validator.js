const Joi = require('joi');

// 🔹 Question Validator
const questionSchema = Joi.object({
  questionText: Joi.string().trim().required().messages({
    'string.empty': 'Question text is required'
  }),

  topic: Joi.string().trim().required().messages({
    'string.empty': 'Topic is required'
  }),

  type: Joi.string()
    .valid('MCQ', 'SUBJECTIVE')
    .default('MCQ'),

  options: Joi.when('type', {
    is: 'MCQ',
    then: Joi.array()
      .items(Joi.string().trim())
      .min(2)
      .required()
      .messages({
        'array.min': 'MCQ must have at least 2 options'
      }),
    otherwise: Joi.forbidden()
  }),

  correctAnswer: Joi.when('type', {
    is: 'MCQ',
    then: Joi.string().required().messages({
      'string.empty': 'Correct answer is required for MCQ'
    }),
    otherwise: Joi.optional()
  }),

  marks: Joi.number().min(0).required().messages({
    'number.base': 'Marks must be a number',
    'any.required': 'Marks are required'
  })
});

// 🔹 Create Exam Validator
const createExamSchema = Joi.object({
  examName: Joi.string().trim().required().messages({
    'string.empty': 'Exam name is required'
  }),

  examDate: Joi.date().required().messages({
    'date.base': 'Invalid exam date',
    'any.required': 'Exam date is required'
  }),

  examDuration: Joi.number().min(1).required().messages({
    'number.base': 'Exam duration must be a number',
    'any.required': 'Exam duration is required'
  }),

  examQuestions: Joi.array()
    .items(questionSchema)
    .min(1)
    .required()
    .messages({
      'array.min': 'At least one question is required'
    }),

  examStatus: Joi.string()
    .valid('DRAFT', 'PUBLISHED', 'COMPLETED')
    .default('DRAFT')
});

const createExamValidator = (req, res, next) => {
  let parsedBody = req.body;
  if (typeof parsedBody === 'string') {
    try {
      parsedBody = JSON.parse(parsedBody);
    } catch (e) {
      return res.status(400).json({
        success: false,
        message: 'Invalid JSON body'
      });
    }
  }

  const payload = parsedBody?.data ?? parsedBody;
  const { value, error } = createExamSchema.validate(payload, {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.details.map((err) => err.message)
    });
  }

  req.body = value;
  next();
};

module.exports = {
  createExamSchema,
  createExamValidator
};