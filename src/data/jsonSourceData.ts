//import { JsonSource } from "smart-ai-gateway-sdk"
import type { JsonRecord, JsonValue } from "smart-ai-gateway-sdk"

const tags: JsonValue = ["leave", "resume"];
export const jsonSourceData: JsonRecord[] = [
 
    {
      category: {
        name: "How to apply for leave"
      },
      answer: "Leave request procedure",
      resolution: "Submit your leave request through the HR portal and await approval.",
      tags: tags
    },

    {
      category: {
        name: "How to update my resume"
      },
      answer: "Resume update procedure",
      resolution: "Log in to the employee portal and navigate to the resume section to make updates.",
      tags: tags
    }
];

/* export const jsonSourceData = new JsonSource({
  records: records,
  searchableFields: ["category.name", "answer"],
  answerField: "resolution"
}); */