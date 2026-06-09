const Joi = require('joi');

const schemas = {
  register: Joi.object({
    name:     Joi.string().min(2).max(100).required(),
    email:    Joi.string().email().required(),
    password: Joi.string().min(8).pattern(/^(?=.*[A-Z])(?=.*[0-9])/).required()
              .messages({ 'string.pattern.base': 'Password needs 1 uppercase + 1 number' }),
    profile:  Joi.object({ bio: Joi.string().max(500), avatarUrl: Joi.string().uri() }),
  }),
  login: Joi.object({
    email:    Joi.string().email().required(),
    password: Joi.string().required(),
  }),
  createPost: Joi.object({
    title:       Joi.string().min(3).max(200).required(),
    content:     Joi.string().max(50000),
    published:   Joi.boolean(),
    categoryIds: Joi.array().items(Joi.string()),
  }),
};

const validate = (schemaName) => (req, res, next) => {
  const schema = schemas[schemaName];
  if (!schema) return next();

  const { error } = schema.validate(req.body, { abortEarly: false });
  if (error) {
    const messages = error.details.map((d) => d.message);
    return res.status(400).json({ success: false, errors: messages });
  }
  next();
};

module.exports = { validate, schemas };
