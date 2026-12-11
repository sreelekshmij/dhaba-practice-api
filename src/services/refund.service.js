
const DUPLICATE_WINDOW_MINUTES = 10;

const findPossibleDuplicate = (purchases) => {
  for (let i = 0; i < purchases.length; i++) {
    for (let j = i + 1; j < purchases.length; j++) {
      const first = purchases[i];
      const second = purchases[j];

      if (
        first.id === second.id ||
        first.amount_inr !== second.amount_inr
      ) {
        continue;
      }

      const firstTime = new Date(first.at).getTime();
      const secondTime = new Date(second.at).getTime();

      if (!Number.isFinite(firstTime) || !Number.isFinite(secondTime)) {
        continue;
      }

      const differenceMinutes =
        Math.abs(firstTime - secondTime) / (1000 * 60);

      if (differenceMinutes <= DUPLICATE_WINDOW_MINUTES) {
        return { first, second };
      }
    }
  }

  return null;
};


const authorizeRefund = (ticket, category) => {
  const financialCategories = [
    "billing_dispute",
    "payment_issue",
    "suspected_fraud",
    "duplicate_charge",
  ];

  if (!financialCategories.includes(category)) {
    return {
      approved: false,
      amount: 0,
      reason: "No refund decision is required for this request.",
      needs_human: false,
    };
  }

  const successfulPurchases = ticket.purchases.filter(
    (purchase) => purchase.status === "successful"
  );

  const initiatedPurchases = ticket.purchases.filter(
    (purchase) => purchase.status === "initiated"
  );

  const possibleDuplicate = findPossibleDuplicate(ticket.purchases);

  let reason = "Refund eligibility requires human review.";

  if (possibleDuplicate) {
    reason =
      "Multiple payment attempts with the same amount occurred close together. Payment settlement must be verified.";
  } else if (
    successfulPurchases.length === 0 &&
    initiatedPurchases.length > 0
  ) {
    reason =
      "Payment is still initiated. Successful settlement must be verified.";
  } else if (successfulPurchases.length === 0) {
    reason =
      "No successful payment found. Refund cannot be authorized.";
  }

  return {
    approved: false,
    amount: 0,
    reason,
    needs_human: true,
  };
};


const applyRefundAuthorization = (ticket, triageResponse) => {
  const refundDecision = authorizeRefund(ticket, triageResponse.category);

  const humanReviewCategories = [
    "billing_dispute",
    "payment_issue",
    "subscription_cancellation",
    "account_issue",
    "suspected_fraud",
    "duplicate_charge",
    "invoice_request",
  ];

  let severity = triageResponse.severity;

  if (triageResponse.category === "suspected_fraud") {
    severity = 4;
  }

  if (triageResponse.category === "duplicate_charge") {
    severity = Math.max(severity, 3);
  }

  return {
    ...triageResponse,
    severity,
    refund: {
      approved: false,
      amount: 0,
      reason: refundDecision.reason,
    },
    needs_human:
      triageResponse.needs_human ||
      humanReviewCategories.includes(triageResponse.category) ||
      refundDecision.needs_human,
  };
};



module.exports = {
  authorizeRefund,
  applyRefundAuthorization,
};
