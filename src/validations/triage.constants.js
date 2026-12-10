
const CATEGORIES = [
  "billing_dispute",
  "payment_issue",
  "subscription_cancellation",
  "technical_issue",
  "account_issue",
  "feature_request",
  "suspected_fraud",
  "duplicate_charge",
  "invoice_request",
  "subscription_question",
  "general_complaint",
];

const SEVERITY = {
  LOW: 1,
  MEDIUM: 2,
  HIGH: 3,
  CRITICAL: 4,
};

module.exports = {
  CATEGORIES,
  SEVERITY,
};
