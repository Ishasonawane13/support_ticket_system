
const Ticket = require('../models/ticketModel');
const { GoogleGenerativeAI } = require('@google/generative-ai');

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
    model: "gemini-2.0-flash"
});

const analyzeTicketWithGemini = async (title, description) => {
    try {
        const prompt = `
        You are an IT support assistant. Analyze the following support ticket:
        Title: "${title}"
        Description: "${description}"
        
        Output a strict JSON object with two fields:
        1. "category": Must be one of ["Software", "Hardware", "Network", "Other"]
        2. "priority": Must be one of ["Low", "Medium", "High"]
        
        - "High" priority is for system crashes, security breaches, or total outages.
        - "Medium" is for bugs or partial outages.
        - "Low" is for minor requests or general inquiries.
        
        Return ONLY the JSON object, no other text.`;

        const result = await model.generateContent(prompt);
        const responseText = result.response.text();

        console.log("Gemini raw response:", responseText);

        // Parse the JSON response
        const parsed = JSON.parse(responseText);

        // Validate the response has required fields
        const validCategories = ["Software", "Hardware", "Network", "Other"];
        const validPriorities = ["Low", "Medium", "High"];

        const category = validCategories.includes(parsed.category) ? parsed.category : "Other";
        const priority = validPriorities.includes(parsed.priority) ? parsed.priority : "Medium";

        console.log("Parsed category:", category, "priority:", priority);

        return { category, priority };

    } catch (error) {
        console.error("Error analyzing ticket with Gemini:", error);
        return { category: "Other", priority: "Medium" };
    }
};

const calculateSLA = (priority) => {
    const now = new Date();
    if (priority === "High") {
        return new Date(now.getTime() + 4 * 60 * 60 * 1000);
    }
    if (priority === "Medium") {
        return new Date(now.getTime() + 24 * 60 * 60 * 1000);
    }
    return new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
}

const createTicket = async (req, res) => {
    const { title, description } = req.body;
    if (!title || !description) {
        return res.status(400).json({ message: "Pls include all fields" });
    }
    try {
        const aiAnalysis = await analyzeTicketWithGemini(title, description);
        const slaDeadline = calculateSLA(aiAnalysis.priority);

        const newTicket = await Ticket.create({
            user: req.user.id,
            title,
            description,
            category: aiAnalysis.category,
            priority: aiAnalysis.priority,
            slaDeadline
        });
        res.status(201).json(newTicket);
    } catch (error) {
        console.error("Error creating ticket:", error);
        res.status(500).json({ message: "Server Error", error: error.message });
    }
};

const getTickets = async (req, res) => {
    const tickets = await Ticket.find({ user: req.user.id }).sort({ slaDeadline: 1 });
    res.status(200).json(tickets);
};

const getAllTickets = async (req, res) => {
    const tickets = await Ticket.find({}).sort({ slaDeadline: 1 }).populate('user', 'name email');
    res.status(200).json(tickets);
};


const updateTicket = async (req, res) => {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
        return res.status(404).json({ message: 'Ticket not found' });
    }

    const updatedTicket = await Ticket.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );

    res.status(200).json(updatedTicket);
};

module.exports = { createTicket, getTickets, getAllTickets, updateTicket };
