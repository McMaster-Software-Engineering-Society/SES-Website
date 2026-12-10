import type { GoogleFormConfig } from "types/google-form";

// Opens the real Google Form with the answers filled in, ready to submit.
export const buildFormUrl = (
  form: GoogleFormConfig,
  answers: Record<string, string>,
) => {
  const params = new URLSearchParams(
    form.questions.map((question) => [
      `entry.${question.entryId}`,
      answers[question.entryId] ?? "",
    ]),
  );
  return `https://docs.google.com/forms/d/e/${form.formId}/viewform?${params}`;
};
