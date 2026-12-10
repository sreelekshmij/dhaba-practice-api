
const Joi = require("joi");

const purchaseSchema = Joi.object({
  id: Joi.string().required(),

  type: Joi.string()
    .valid("trial", "renewal")
    .required(),

  amount_inr: Joi.number()
    .min(0)
    .required(),

  status: Joi.string()
    .valid("initiated", "failed", "successful", "renewal")
    .required(),

  at: Joi.string()
    .isoDate()
    .required(),
});

const ticketSchema = Joi.object({
  id: Joi.string().required(),

  received_at: Joi.string()
    .isoDate()
    .required(),

  subject: Joi.string().required(),

  body: Joi.string().required(),

  purchases: Joi.array()
    .items(purchaseSchema)
    .required(),

  app_opens_since_renewal: Joi.number()
    .integer()
    .min(0)
    .required(),
});

module.exports = {
  ticketSchema,
};
