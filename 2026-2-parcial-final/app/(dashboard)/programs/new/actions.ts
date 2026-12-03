"use server"

import { updateTag } from "next/cache";
import { redirect } from "next/navigation";
import { ApiError } from "@/lib/api";
import { createProgram } from "@/lib/program-api";
import { NewProgram } from "@/interfaces/program.interface";
import { getToken } from "@/lib/session";

export type ProgramFormState = { error?: string };

// TODO Reto 3: createProgramAction
export async function createClubAction(
    _prev: ClubFormState,
    formData: FormData
): Promise<ClubFormState> {
    const token = await getToken();
    if (!token) redirect("/login?from=/clubs/new");

    const description = String(formData.get("description") ?? "").trim();
    const club: NewClub = {
        name: String(formData.get("name") ?? "").trim(),
        maxMembers: Number(formData.get("maxMembers") ?? ""),
        // Si la descripcion esta vacia, no se envia
        ...(description && { description }),
    };

    let id: string;

    try {
        ({ id } = await createClub(club, token));
    } catch (error) {
        if (error instanceof ApiError && error.status === 401) {
            redirect("/login?from=/clubs/new");
        }
        if (error instanceof ApiError && error.status === 409) {
            return { error: "Ya existe un club con ese nombre" };
        }
        return {
            error:
                error instanceof ApiError
                    ? error.message
                    : "Error inesperado, contacte a su admin",
        };
    }

    updateTag("clubs");
    redirect(`/clubs/${id}`);
}
