const { ticketSchema } = require("../validations/ticket.validation");
const { processTicket } = require("../services/triage.service");

const triageTicket = async (req, res) => {
  try {
    const { error, value } = ticketSchema.validate(req.body, {
      abortEarly: false,
    });

    if (error) {
      return res.status(400).json({
        success: false,
        message: "Invalid ticket data.",
        errors: error.details.map((detail) => detail.message),
      });
    }

    const result = await processTicket(value);

    return res.status(200).json({
      success: true,
      data: result,
    });
  } catch (error) {
    console.error("Ticket triage failed.");

    return res.status(500).json({
      success: false,
      message: "Unable to process ticket. Please try again.",
    });
  }
};

module.exports = {
  triageTicket,
};