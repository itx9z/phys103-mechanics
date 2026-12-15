export type Example = {
  prompt: string;
  method: string;
  formula: string;
  result: string;
};
export type Question = {
  id: string;
  lesson: string;
  level: number;
  prompt: string;
  choices: string[];
  reason: string;
};
export function parse(text: string) {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((block) => {
      const [
        head,
        summary,
        body,
        formula,
        first,
        second,
        mistake,
        flash,
        ...bank
      ] = block
        .trim()
        .split(/\r?\n/)
        .map((s) => s.trim());
      const [sections, title, english, goal] = head.split("|");
      const id = sections.split("–")[0];
      const unit = Number(id.split(".")[0]);
      const examples = [first, second].map((row) => {
        const [prompt, method, formula, result] = row.split("|");
        return { prompt, method, formula, result };
      });
      const questions: Question[] = bank.map((row, level) => {
        const [prompt, answer, b, c, reason] = row.split("|");
        return {
          id: id + "-" + level,
          lesson: id,
          level,
          prompt,
          choices: [answer, b, c],
          reason,
        };
      });
      return {
        id,
        unit,
        sections,
        title,
        english,
        goal,
        summary,
        body,
        formula,
        examples,
        mistake,
        flash,
        questions,
      };
    });
}
export type Lesson = ReturnType<typeof parse>[number];
