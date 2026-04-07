const Joi=require('joi')

const answerSchema = Joi.object({
    questionId: Joi.string().required().messages({
        'string.empty': 'Question id is required',
        'any.required': 'Question id is required',
    }),
    selectedOption: Joi.string().trim(),
    answerText: Joi.string().trim(),
    isCorrect: Joi.boolean(),
    marksAwarded: Joi.number().min(0),
})

const createSubmissionSchema = Joi.object({
    examId: Joi.string().required().messages({
        'string.empty': 'Exam id is required',
        'any.required': 'Exam id is required',
    }),
    answers: Joi.array().items(answerSchema).min(1).required().messages({
        'array.base': 'Answers must be an array',
        'array.min': 'At least one answer is required',
        'any.required': 'Answers are required',
    }),
    status: Joi.string().valid('IN_PROGRESS', 'SUBMITTED', 'AUTO_SUBMITTED'),
    submittedAt: Joi.date(),
    timeSpent: Joi.number().min(0),
})

const createSubmissionValidator = (req, res, next) => {
    let parsedBody = req.body
    if (typeof parsedBody === 'string') {
        try {
            parsedBody = JSON.parse(parsedBody)
        } catch (e) {
            return res.status(400).json({
                success: false,
                message: 'Invalid JSON body',
            })
        }
    }

    const payload = parsedBody?.data ?? parsedBody
    const { value, error } = createSubmissionSchema.validate(payload, {
        abortEarly: false,
        allowUnknown: false,
        stripUnknown: true,
    })

    if (error) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: error.details.map((err) => err.message),
        })
    }

    req.body = value
    next()
}

module.exports = {
    createSubmissionValidator,
}