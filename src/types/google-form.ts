export type Question = {
  // The Google Form's `entry.<id>` field this answer pre-fills.
  entryId: string;
  label: string;
  type: "text" | "email";
  long?: boolean;
  placeholder: string;
  required?: boolean;
};

export type GoogleFormConfig = {
  title: string;
  // From the form's URL, not the forms.gle short link.
  formId: string;
  questions: Question[];
};
