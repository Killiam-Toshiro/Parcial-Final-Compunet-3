import { Suspense } from "react";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProgram } from "@/lib/program-api";

// TODO Reto 2: detalle del programa con sus estudiantes, generateMetadata y notFound()
// TODO Reto 4: formulario para asignar estudiantes (AssignStudentsForm)
export default function ProgramDetailPage() {
  return <p>Pendiente</p>
}

export async function generateMetadata({
  params,
}: PageProps<"/programs/[id]">): Promise<Metadata> {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) return { title: "Programa no encontrado" };
  return {
    title: program.name,
    description: program.code || `Codigo del programa ${program.name}`,
  };
}

async function ProgramDetail({
  params,
}: Pick<PageProps<"/programs/[id]">, "params">) {
  const { id } = await params;
  const program = await getProgram(id);
  if (!program) notFound();

  const members = program.members ?? [];

  return (
    <article className="space-y-3">
      <h1 className="text-2xl font-bold">{program.name}</h1>
      <p>{program.code || "Sin codigo"}</p>
      <p>Cupo: {program.maxMembers}</p>

      <h2 className="text-xl font-bold">Miembros</h2>
      {members.length > 0 ? (
        <ul className="space-y-1">
          {members.map((member) => (
            <li key={member.id}>
              {member.name} — {member.email}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-slate-500">Este club no tiene miembros</p>
      )}

      <MembersForm clubId={program.id} />
      <DeleteClubButton clubId={program.id} />
    </article>
  );
}

export default function ClubDetailPage({
  params,
}: PageProps<"/clubs/[id]">) {
  return (
    <Suspense fallback={<p>Cargando club...</p>}>
      <ClubDetail params={params} />
    </Suspense>
  );
}
