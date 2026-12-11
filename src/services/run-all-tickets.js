
const data = require("../../fixtures/dhaba_tickets.json");
const { processTicket } = require("./triage.service");

const runAllTickets = async () => {
  console.log("\nStarting ticket evaluation...\n");

  for (const ticket of data.tickets) {
    try {
      const result = await processTicket(ticket);

      console.log("--------------------------------");
      console.log("Ticket ID:", ticket.id);
      console.log("Category:", result.category);
      console.log("Severity:", result.severity);
      console.log("Refund:", result.refund);
      console.log("Needs Human:", result.needs_human);
      console.log("Confidence:", result.confidence);
      console.log("Reply Draft:", result.reply_draft);
    } catch (error) {
      console.error(`Failed to process ${ticket.id}:`, error.message);
    }
  }

  console.log("\nTicket evaluation completed.");
};

runAllTickets();
