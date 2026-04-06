const Joi=require('joi')
const options = {
   abortEarly: false,
   allowUnknown: false,
   stripUnknown: true,
   
};
const signupSchema=Joi.object({
    name:Joi.string().required().min(3).max(50).messages({
        'string.empty':'Name is required',
        'string.min':'Name must be at least 3 characters long',
        'string.max':'Name must be less than 50 characters long'
    }),
    email:Joi.string().email().required().messages({
        'string.empty':'Email is required',
        'string.email':'Invalid email address'
    }),
    password:Joi.string().required().min(8).max(50).messages({
        'string.empty':'Password is required',
        'string.min':'Password must be at least 8 characters long',
        'string.max':'Password must be less than 50 characters long'
    }),
})
const loginSchema=Joi.object({
    email:Joi.string().email().required().messages({
        'string.empty':'Email is required',
        'string.email':'Invalid email address'
    }),
    password:Joi.string().required().min(8).max(50).messages({
        'string.empty':'Password is required',
        'string.min':'Password must be at least 8 characters long',
        'string.max':'Password must be less than 50 characters long'
    }),
})
//common validation function
const validate=(schema)=>(req,res,next)=>{
    const {value,error}=schema.validate(req.body,options)
    if (error) {
        const errors = error.details.map((err) => ({
            field: err.path[0],
            message: err.message
        }));

        return res.status(422).json({
            success: false,
            message: "Validation failed",
            errors
        });
    }
    req.body = value;

    next();
}
module.exports = {
    signupValidator: validate(signupSchema),
    loginValidator: validate(loginSchema)
};