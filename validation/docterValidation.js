const joi = require("joi");

//users register
const registerSchema = joi.object({
  name: joi.string().required(),

  email: joi.string().email().required(),

  password: joi.string().min(6).required(),

  phone: joi.string().length(10).optional()
});


// users login (JOI)
const loginSchema = joi.object({
  email: joi.string().email().required(),
  password: joi.string().required()
});



//  users updation (JOI)
const updateUserSchema = joi.object({
  name: joi.string().optional(),
  email: joi.string().email().optional(),
  phone: joi.string().length(10).optional()
});

module.exports = {
  registerSchema,
  loginSchema,
  updateUserSchema
};
