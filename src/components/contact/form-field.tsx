import type { Question } from "types/google-form";
import { focusClass } from "@components/ui/styles";

type Props = { question: Question };

const inputClass = `w-full rounded-xl border border-rule bg-white px-4 py-3 text-ink placeholder:text-ink-muted ${focusClass}`;

export default function FormField({ question }: Readonly<Props>) {
  const shared = {
    id: question.entryId,
    name: question.entryId,
    placeholder: question.placeholder,
    required: question.required,
    className: inputClass,
  };
  return (
    <div>
      <label htmlFor={question.entryId} className="mb-2 block font-bold">
        {question.label}
        {question.required && <span className="text-maroon-link"> *</span>}
      </label>
      {question.long ? (
        <textarea rows={4} {...shared} />
      ) : (
        <input type={question.type} {...shared} />
      )}
    </div>
  );
}
