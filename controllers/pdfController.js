import PDFDocument from "pdfkit";

export const pdfGenerate = async (req, res) => {
  try {
    const { result } = req.body;
    if (!result) return res.status(400).json({ error: "No content provided" });
    const doc = new PDFDocument({ margin: 50 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader(
      "Content-Disposition",
      "attachment; filename=ExamNotesAI.pdf",
    );
    doc.pipe(res);

    //  Title
    doc.fontSize(24).text("ExamNotes AI", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Importance:${result.importance}`);
    doc.moveDown();

    // Subtopics
    doc.fontSize(16).text("Sub Topics");
    doc.moveDown(0.5);
    Object.entries(result.subTopic).forEach(([star, topics]) => {
      doc.moveDown(0.5);
      doc.fontSize(13).text(`${star}, topics:`);
      topics.forEach((topic) => {
        doc.fontSize(12).text(`• ${topic}`);
      });
    });
    doc.moveDown();

    //Notes
    doc.fontSize(16).text("Notes");
    doc.moveDown(0.5);
    doc.fontSize(12).text(`${result.notes.replace(/[#*]/g, "")}`);
    doc.moveDown();

    // Revision Points
    doc.fontSize(16).text("Revision Points");
    doc.moveDown(0.5);
    result.revisionPoints.forEach((point) => {
      doc.fontSize(12).text(`• ${point}`);
    });
    doc.moveDown();

    // Questions
    doc.fontSize(13).text("Important Questions");
    doc.moveDown(0.5);

    doc.fontSize(13).text("Short Questions:");
    result.questions.short.forEach((question) => {
      doc.fontSize(12).text(`• ${question}`);
    });
    doc.moveDown(0.5);

    doc.fontSize(13).text("Long Questions:");
    result.questions.long.forEach((question) => {
      doc.fontSize(12).text(`• ${question}`);
    });
    doc.moveDown(0.5);

    // Diagram
    doc.fontSize(13).text("Diagram Questions:");
    doc.fontSize(12).text(result.questions.diagram || "None");
    doc.end();
  } catch (error) {
    console.log(error);
  }
};
