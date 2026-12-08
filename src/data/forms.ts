import type { GoogleFormConfig } from "types/google-form";

export const pastOutlineDropbox = "https://forms.gle/NFxt9QXtt5jrqXYn8";

export const submitBlogForm = "https://forms.gle/ZvhBSTgy9sgktyse6";

export const suggestionForm: GoogleFormConfig = {
  title: "Submit a Suggestion",
  formId: "1FAIpQLScJQGmXWFOLgenC0e4DAbt9xKor1HdrZlWnnVGDyetT1CfLfQ",
  questions: [
    {
      entryId: "1531492032",
      label: "Name",
      type: "text",
      placeholder: "Your name",
    },
    {
      entryId: "432740948",
      label: "Email",
      type: "email",
      placeholder: "Your email",
    },
    {
      entryId: "1666418087",
      label: "Suggestion",
      type: "text",
      long: true,
      placeholder: "Write your suggestion here",
      required: true,
    },
  ],
};

export const academicConcernsForm: GoogleFormConfig = {
  title: "Tell us Your Concerns",
  formId: "1FAIpQLSf3j3sJUfMcwHpdMYZOTMLOdWyMz6OKDCt5Y5cmlamyybj9mQ",
  questions: [
    {
      entryId: "351571338",
      label: "Course",
      type: "text",
      placeholder: "Course name",
      required: true,
    },
    {
      entryId: "993931929",
      label: "Instructor/TA (if applicable)",
      type: "text",
      placeholder: "Instructor name",
    },
    {
      entryId: "877834984",
      label: "What works well in the course?",
      type: "text",
      long: true,
      placeholder: "Write positive feedback here",
    },
    {
      entryId: "1089608747",
      label: "What are your concerns or issues with the course?",
      type: "text",
      long: true,
      placeholder: "Write your concerns here",
    },
    {
      entryId: "1390866896",
      label: "Suggestions for improvement?",
      type: "text",
      long: true,
      placeholder: "Write your suggestions here",
    },
    {
      entryId: "1382325484",
      label: "Anything else to add?",
      type: "text",
      long: true,
      placeholder: "Write additional information or requests here",
    },
    {
      entryId: "1478958311",
      label: "Email",
      type: "email",
      placeholder: "Your email",
      required: true,
    },
  ],
};
