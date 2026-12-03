import Link from "next/link";
import { Program } from "@/interfaces/program.interface";

// TODO Reto 1: tabla con name (link al detalle), code y credits
export const ProgramTable2 = () => {
  return <p>Pendiente</p>
}

export const ProgramTable = ({ programs }: { programs: Program[] }) => {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="bg-gray-800 text-white">
          <tr>
            <th className="p-3">Nombre</th>
            <th className="p-3">Codigo</th>
            <th className="p-3">Creditos</th>
          </tr>
        </thead>
        <tbody>
          {programs.map((program) => (
            <tr key={program.id} className="border-b border-slate-200 bg-white">
              <td className="p-3">
                <Link
                  href={`/clubs/${program.id}`}
                  className="font-medium text-blue-600 hover:underline"
                >
                  {program.name}
                </Link>
              </td>
              <td className="p-3">{program.code || "Sin codigo"}</td>
              <td className="p-3">{program.credits}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
