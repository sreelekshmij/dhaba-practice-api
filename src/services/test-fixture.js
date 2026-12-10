const data = require("../../fixtures/dhaba_tickets.json");

const {
  generateAITriage,
} = require("./ai-triage.service");

const testAITriage = async () => {
  try {
    const ticket = data.tickets.find(
      (item) => item.id === "T-1001"
    );

    const result = await generateAITriage(ticket);

    console.log("AI Triage Result:");
    console.log(JSON.stringify(result, null, 2));
  } catch (error) {
    console.error("AI Triage Error:", error.message);
  }
};

testAITriage();