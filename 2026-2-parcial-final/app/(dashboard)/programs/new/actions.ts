"use server"

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { createProgram } from "@/lib/program-api";
import type { NewProgram } from "@/interfaces/program.interface";
import { getToken } from "@/lib/session";

export type ProgramFormState = { error?: string };

// TODO Reto 3: createProgramAction
export async function createProgramAction(
  _prev: ProgramFormState,
  formData: FormData
): Promise<ProgramFormState> {
  const token = await getToken();
  if (!token) redirect("/login?from=/programs/new");

  const name = String(formData.get("name") ?? "").trim();
  const code = String(formData.get("code") ?? "").trim();
  const rawCredits = formData.get("credits");
  const credits =
    typeof rawCredits === "string" && rawCredits.trim() !== ""
      ? Number(rawCredits)
      : NaN;

  if (
    name.length < 3 ||
    !Number.isInteger(credits) ||
    credits <= 0
  ) {
    return { error: "Revisa el nombre y los créditos ingresados." };
  }

  const program: NewProgram = { name, code, credits };
  let id: string;

  try {
    ({ id } = await createProgram(program, token));
  } catch (error) {
    if (error instanceof ApiError && error.status === 401) {
      redirect("/login?from=/programs/new");
    }
    if (error instanceof ApiError && error.status === 409) {
      return { error: "Ya existe un programa con ese nombre o código" };
    }
    if (error instanceof ApiError && error.status === 403) {
      return { error: "Solo un administrador puede crear programas" };
    }
    return {
      error:
        error instanceof ApiError
          ? error.message
          : "Error inesperado, reportar a soporte",
    };
  }

  updateTag("programs");
  redirect(`/programs/${id}`);
}
