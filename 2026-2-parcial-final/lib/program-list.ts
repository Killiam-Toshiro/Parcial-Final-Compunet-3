import { Program } from "@/interfaces/program.interface";

export function filterClubs(programs: Program[], term = ""): Program[] {
  const value = term.trim().toLowerCase();
  if (!value) return programs;
  return programs.filter((program) =>
    [program.name, program.description ?? ""].some((field) =>
      field.toLowerCase().includes(value)
    )
  );
}
