const { generateAITriage } = require("./ai-triage.service");

const {
  applyRefundAuthorization,
} = require("./refund.service");

const {
  checkTicketProcessed,
  markTicketProcessed,
  getProcessedTicket,
} = require("./idempotency.service");   

const processTicket = async (ticket) => {
  if (checkTicketProcessed(ticket.id)) {
  console.log("Returning cached triage result.");
  return getProcessedTicket(ticket.id);
}

  const aiResponse = await generateAITriage(ticket);

  const finalResponse = applyRefundAuthorization(
    ticket,
    aiResponse
  );

  markTicketProcessed(ticket.id, finalResponse);

  return finalResponse;
};

module.exports = {
  processTicket,
};