const { triageResponseSchema } = require("../validations/response.validation");

const generateFixtureResponse = (ticket) => {
    let response;
  if (
  ticket.body.toLowerCase().includes("unexpected charge") ||
  ticket.body.toLowerCase().includes("charged") || ticket.subject.toLowerCase().includes("charged")
) {
  response = {
    ...response,
    category: "billing_dispute",
    severity: 3,
    refund: {
      approved: false,
      amount: 0,
      reason: "The charge requires billing verification before any refund decision.",
    },
    reply_draft:
      "We understand your concern about the unexpected charge. Our team will review the billing details and get back to you.",
    needs_human: true,
    confidence: 0.95,
  };
}
if (
  ticket.subject.toLowerCase().includes("activate") ||
  ticket.body.toLowerCase().includes("payment deducted")
) {
  response = {
    ...response,
    category: "payment_issue",
    severity: 3,
    refund: {
      approved: false,
      amount: 0,
      reason: "Payment status must be verified before considering a refund.",
    },
    reply_draft:
      "We understand that your payment appears to have been deducted but your plan is not active. Our team will verify the transaction and help resolve this.",
    needs_human: true,
    confidence: 0.95,
  };
}

if (
  ticket.subject.toLowerCase().includes("fraud") ||
  ticket.body.toLowerCase().includes("did not install")
) {
  response = {
    ...response,
    category: "suspected_fraud",
    severity: 4,
    refund: {
      approved: false,
      amount: 0,
      reason:
        "Fraud allegations require investigation and payment verification before any refund decision.",
    },
    reply_draft:
      "We take this concern very seriously. Our team will urgently investigate the reported transactions and contact you with an update.",
    needs_human: true,
    confidence: 0.98,
  };
}

if (
  ticket.body.toLowerCase().includes("charged twice") ||
  ticket.body.toLowerCase().includes("duplicate charge") ||
  ticket.subject.toLowerCase().includes("double charge")
) {
  response = {
    ...response,
    category: "duplicate_charge",
    severity: 3,
    refund: {
      approved: false,
      amount: 0,
      reason:
        "Both transactions must be verified before determining whether a duplicate payment occurred.",
    },
    reply_draft:
      "We understand your concern about being charged twice. Our team will verify both transactions and help resolve any duplicate payment.",
    needs_human: true,
    confidence: 0.96,
  };
}

  const { error, value } = triageResponseSchema.validate(response, {
    abortEarly: false,
  });

  if (error) {
    throw new Error("Fixture response validation failed.");
  }

  return value;
};

module.exports = {
  generateFixtureResponse,
};