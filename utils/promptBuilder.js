export const buildPrompt = ({
  topic,
  classLevel,
  examType,
  revisionMode,
  includeDiagrams,
  includeChart,
}) => {
  return `
    You are a STRICT JSON generator for an exam preparation system.

    ⚠️ VERY IMPORTANT:
    - Output MUST be a valid JSON
    - Your response will be parsed using JSON.parse()
    - INVALID JSON will cause system failure
    - Use ONLY double quotes "
    - NO comments, NO trailing commas
    - Escape line breaks with \\n
    - Do NOT use emojis inside text values

    TASK:
    Convert the given topic into exam-focused notes.

    INPUT:
    Topic: ${topic}
    Class Level: ${classLevel || "Not specified"}
    Exam Type: ${examType || "General"}
    Revision Mode: ${revisionMode ? "ON" : "OFF"}
    Include Diagrams: ${includeDiagrams ? "YES" : "NO"}
    Include Chart: ${includeChart ? "YES" : "NO"}

    GLOBAL CONTENT RULES:
    - Use clear, simple, exam-oriented language
    - Notes Must be Markdown formatted
    - Headings and bullet points only

    REVISION MODE RULES (CRITICAL):
    - If REVISION MODE is ON:
      - Notes must be VERY SHORT
      - Only bullet points
      - One-line answers only
      - Definations, formulas, keywords
      - No paragraphs
      - No explanations
      - Content must feel like:
        - last-day revision
        - 5-minutes exam cheat sheet
      - Revision Points MUST summarise All importants facts

    - If REVISION MODE is OFF:
      - Notes must be DETAILED but exam-focused
      - Each topic shhould include:
        - Defination
        - short explanation
        - examples (if applicable)
    - Paragraphs length: max 2-4 lines
    - No storytelling, no extra theory

    IMPORTANT RULES:
    - Divide sub-topics into THREE categories:
      - ⭐ Very important topics
      - ⭐⭐ Important topics
      - ⭐⭐⭐ Frequent Asked Topics
    - All three categories MUST be present
    - Base importance on exam frequency and weightage

    DIAGRAM RULES:
    - If INCLUDE DIAGRAMS is YES:
      - Diagram.data MUST be a SINGLE STRING
      - Valid Mermaid syntax only
      - Must start with: graph TD
      - Wrap EVERY node label in square brackets [ ]
      - Do NOT use special characters inside labels
    - If INCLUDE DIAGRAMS is NO:
      - Diagram.data MUST be ""

    CHART RULES (RECHARTS):
    - If INCLUDE CHART is YES:
      - charts array MUST NOT be empty
      - Generate at least ONE charts
      - Choose chart based on topic type:
       - THEORY topic -> Bar or pie (importnace / weightage)
       - PROCESS topic -> bar or line (steps / stages)
    - Use numeric values ONLY
    - Labels Must be short and exam-oriented
    - If INCLUDE CHART is NO:
      - charts array MUST be empty []

    CHART TYPES ALLOWED:
    - bar
    - line
    - pie

    CHART OBJECT FORMAT:
    {
      "type": "bar | line | pie",
      "title: "string",
      "data: [
      {"name": "string", "value": 10},
      ] 
    }

    STRICT JSON FORMAT (DO NOT CHANGE):

    {
    "subTopic:{
     "⭐ : [],
     "⭐⭐ : [],
     "⭐⭐⭐ : [],
    },
    "importance": "⭐ | ⭐⭐ | ⭐⭐⭐",
    "notes": "string",
    "revisionPoints":[],
    "questions: {
        "short": [],
        "long": [],
        "diagram":""
    },
    "diagram":{
    "type":"flowchart | process | graph",
    "data":""
    },
    "charts":[]
    }

    RETURN ONLY VALID JSON.
    `;
};
