
const { triageResponseSchema } = require("./response.validation");

const response = {
  category: "billing_dispute",
  severity: 3,
  refund: {
    approved: false,
    amount: 0,
    reason: "Requires billing verification",
  },
  reply_draft: "We understand your concern. Our team will review this.",
  needs_human: true,
  confidence: 0.92,
};

const { error, value } = triageResponseSchema.validate(response, {
  abortEarly: false,
});

if (error) {
  console.log("Validation failed:");
  console.log(error.details);
} else {
  console.log("Response validation successful!");
}
