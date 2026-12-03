import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProgram } from "@/lib/program-api";

// TODO Reto 4: formulario para asignar estudiantes (AssignStudentsForm)

export async function generateMetadata({
  params,
}: PageProps<"/programs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) return { title: "Programa no encontrado" };
  return {
    title: program.name,
    description: `Programa ${program.code}`,
  };
}

async function ProgramDetail({
  params,
}: Pick<PageProps<"/programs/[id]">, "params">) {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) notFound();

  const students = program.students ?? [];

  return (
    <article className="space-y-3">
      <h1 className="text-2xl font-bold">{program.name}</h1>
      <p>Código: {program.code}</p>
      <p>Créditos: {program.credits}</p>

      <h2 className="text-xl font-bold">Estudiantes</h2>
      {students.length > 0 ? (
        <ul className="space-y-1">
          {students.map((student) => (
            <li key={student.id}>
              {student.name} — {student.email}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-500">Este programa no tiene estudiantes</p>
      )}
    </article>
  );
}

export default function ProgramDetailPage({
  params,
}: PageProps<"/programs/[id]">) {
  return (
    <Suspense fallback={<p>Cargando programa...</p>}>
      <ProgramDetail params={params} />
    </Suspense>
  );
}
