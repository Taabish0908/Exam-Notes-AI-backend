import NotesModel from "../models/notes.model.js";

export const getMyNotes = async (req, res) => {
  try {
    const notes = await NotesModel.find({ user: req.userId })
      .select(
        "topic classLevel examType revisionMode includeDiagrams includeChart createdAt",
      )
      .sort({ createdAt: -1 });
    if (!notes) return res.status(404).json({ message: "No notes found" });
    return res.status(200).json({ notes });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `get My Notes error ${error}` });
  }
};

export const getSingleNote = async (req, res) => {
  try {
    const note = await NotesModel.findOne({
      _id: req.params.id,
      user: req.userId,
    });
    if (!note) return res.status(404).json({ message: "Note not found" });
    return res.status(200).json({
      content: note.content,
      topic: note.topic,
      createdAt: note.createdAt,
    });
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: `get Single Note error ${error}` });
  }
};
