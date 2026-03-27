import NotesModel from "../models/notes.model.js";
import UserModel from "../models/user.model.js";
import { generateGemeniResponse } from "../services/gemini.services.js";
import { buildPrompt } from "../utils/promptBuilder.js";

export const generateNotes = async (req, res) => {
  try {
    const {
      topic,
      classLevel,
      examType,
      revisionMode = false,
      includeDiagrams = false,
      includeChart = false,
    } = req.body;
    if (!topic) return res.status(400).json({ message: "Topic is required" });
    const user = await UserModel.findById(req.userId);
    if (!user) return res.status(400).json({ message: "User not found" });
    if (user.credits < 10) {
      user.isCreditAvailable = false;
      await user.save();
      return res
        .status(403)
        .json({ message: "Insufficient credits", creditsLeft: user.credits });
    }

    const prompt = buildPrompt({
      topic,
      classLevel,
      examType,
      revisionMode,
      includeDiagrams,
      includeChart,
    });
    const aiResponse = await generateGemeniResponse(prompt);
    const notes = await NotesModel.create({
      user: user._id,
      topic,
      classLevel,
      examType,
      revisionMode,
      includeDiagrams,
      includeChart,
      content: aiResponse,
    });
    user.credits -= 10;
    if (user.credits <= 10) user.isCreditAvailable = false;
    if (!Array.isArray(user.notes)) user.notes = [];
    user.notes.push(notes._id);
    await user.save();
    return res.status(200).json({
      data: aiResponse,
      notesId: notes._id,
      creditsLeft: user.credits,
    });
  } catch (error) {
    console.log(error);
    return res
      .status(500)
      .json({ error: "AI generation failed", message: error.message });
  }
};
