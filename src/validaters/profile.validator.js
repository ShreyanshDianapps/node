const Joi = require('joi');

// 🔹 Subject Validator
const subjectSchema = Joi.object({
  subjectName: Joi.string().trim().required().messages({
    'string.empty': 'Subject name is required'
  }),

  subjectCode: Joi.string().trim().required().messages({
    'string.empty': 'Subject code is required'
  }),

  subjectDescription: Joi.string().trim().required().messages({
    'string.empty': 'Subject description is required'
  })
});

// 🔹 Create Profile Validator
const createProfileValidator = (req, res, next) => {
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
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: ['Request body is required and must be a JSON object']
    });
  }

  const schema = Joi.object({
    class: Joi.string().trim().required(),

    section: Joi.string().trim().required(),

    rollNumber: Joi.string().trim().required(),

    address: Joi.string().trim().required(),

    optInSubjects: Joi.array()
      .items(subjectSchema)
      .min(1)
      .required()
      .messages({
        'array.min': 'At least one subject is required'
      })
  }).required().messages({
    'any.required': 'Request body is required',
    'object.base': 'Request body must be a JSON object'
  });

  const { value, error } = schema.validate(payload, {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.details.map(err => err.message)
    });
  }

  req.body = value;
  next();
};

// 🔹 Update Profile Validator (Optional but recommended)
const updateProfileValidator = (req, res, next) => {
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
  const schema = Joi.object({
    class: Joi.string().trim(),

    section: Joi.string().trim(),

    rollNumber: Joi.string().trim(),

    address: Joi.string().trim(),

    optInSubjects: Joi.array()
      .items(subjectSchema)
      .min(1)
  }).min(1); // 👈 at least one field required

  const { value, error } = schema.validate(payload, {
    abortEarly: false,
    allowUnknown: false,
    stripUnknown: true
  });

  if (error) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: error.details.map(err => err.message)
    });
  }

  req.body = value;
  next();
};

module.exports = {
  createProfileValidator,
  updateProfileValidator
};