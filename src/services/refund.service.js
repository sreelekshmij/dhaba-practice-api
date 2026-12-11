const authorizeRefund = (ticket) => {
  const successfulPurchases = ticket.purchases.filter(
    (purchase) => purchase.status === "successful"
  );

  const failedPurchases = ticket.purchases.filter(
    (purchase) => purchase.status === "failed"
  );

  const initiatedPurchases = ticket.purchases.filter(
    (purchase) => purchase.status === "initiated"
  );

  const amountCounts = {};

  successfulPurchases.forEach((purchase) => {
    amountCounts[purchase.amount_inr] =
      (amountCounts[purchase.amount_inr] || 0) + 1;
  });

  const possibleDuplicate = Object.values(amountCounts).some(
    (count) => count > 1
  );

  let reason = "Refund eligibility requires human review.";

  if (possibleDuplicate) {
    reason = "Possible duplicate successful payments detected. Human verification required.";
  } else if (successfulPurchases.length === 0) {
    reason = "No successful payment found. Refund cannot be authorized.";
  } else if (initiatedPurchases.length > 0) {
    reason = "Some payments are still initiated and require verification.";
  } else if (failedPurchases.length > 0) {
    reason = "Failed transactions found. Only successful transactions can be considered for refund.";
  }

  return {
    approved: false,
    amount: 0,
    reason,
    needs_human: true,
  };
};

const applyRefundAuthorization = (ticket, triageResponse) => {
  const refundDecision = authorizeRefund(ticket);

  return {
    ...triageResponse,

    refund: {
      approved: refundDecision.approved,
      amount: refundDecision.amount,
      reason: refundDecision.reason,
    },

    needs_human:
      triageResponse.needs_human || refundDecision.needs_human,
  };
};

module.exports = {
  authorizeRefund,
  applyRefundAuthorization,
};