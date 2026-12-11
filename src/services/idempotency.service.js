const processedTickets = new Map();

const checkTicketProcessed = (ticketId) => {
  return processedTickets.has(ticketId);
};

const markTicketProcessed = (ticketId, result) => {
  processedTickets.set(ticketId, result);
};

const getProcessedTicket = (ticketId) => {
  return processedTickets.get(ticketId);
};

module.exports = {
  checkTicketProcessed,
  markTicketProcessed,
  getProcessedTicket,
};