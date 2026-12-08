import type { FormEvent } from "react";
import { headingClass, pillClass } from "@components/ui/styles";
import type { GoogleFormConfig } from "types/google-form";
import { buildFormUrl } from "@utils/google-form";
import FormField from "./form-field";

type Props = { form: GoogleFormConfig };

export default function GoogleForm({ form }: Readonly<Props>) {
  // The browser checks required fields and emails before this runs.
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const answers = Object.fromEntries(
      [...new FormData(event.currentTarget)].map(([key, value]) => [
        key,
        String(value),
      ]),
    );
    window.open(buildFormUrl(form, answers), "_blank", "noopener");
  };

  return (
    <form
      onSubmit={submit}
      className="flex max-w-2xl flex-col gap-6 border-t border-rule-soft pt-6">
      <h2 className={`${headingClass} text-2xl`}>{form.title}</h2>
      {form.questions.map((question) => (
        <FormField key={question.entryId} question={question} />
      ))}
      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className={pillClass.primary}>
          Submit
        </button>
        <p className="text-sm text-ink-muted">
          Opens Google Forms in a new tab, where you send it.
        </p>
      </div>
    </form>
  );
}
