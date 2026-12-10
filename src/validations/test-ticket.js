
const { ticketSchema } = require("./ticket.validation");
const data = require("../../fixtures/dhaba_tickets.json");

const ticket = data.tickets[0];

const { error, value } = ticketSchema.validate(ticket, {
  abortEarly: false,
});

if (error) {
  console.log("Validation failed:");
  console.log(error.details);
} else {
  console.log("Ticket validation successful!");
}
