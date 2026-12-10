const data = require("../../fixtures/dhaba_tickets.json");

const {
  generateFixtureResponse,
} = require("./fixture-triage.service");

const ticket = data.tickets.find((item) => item.id === "T-1009");
console.log("Ticket ID:", ticket);

const result = generateFixtureResponse(ticket);

console.log("Ticket ID:", ticket.id);
console.log("Triage result:");
console.log(JSON.stringify(result, null, 2));