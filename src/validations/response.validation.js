
const Joi = require("joi");
const { CATEGORIES } = require("./triage.constants");

const triageResponseSchema = Joi.object({
  category: Joi.string()
    .valid(...CATEGORIES)
    .required(),

  severity: Joi.number()
    .integer()
    .min(1)
    .max(4)
    .required(),

  refund: Joi.object({
    approved: Joi.boolean().required(),

    amount: Joi.number()
      .min(0)
      .required(),

    reason: Joi.string()
      .required(),
  }).required(),

  reply_draft: Joi.string()
    .min(1)
    .required(),

  needs_human: Joi.boolean()
    .required(),

  confidence: Joi.number()
    .min(0)
    .max(1)
    .required(),
}).unknown(false);

module.exports = {
  triageResponseSchema,
};
