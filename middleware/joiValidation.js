const joiValidation = (schema) => {
  return (req, res, next) => {

       console.log("Joi middleware hit"); 
    const { error } = schema.validate(req.body);

    if (error) {
      return res.status(400).json({
        message: error.details[0].message
      });
    }

    next();
  };
};

module.exports = joiValidation;
