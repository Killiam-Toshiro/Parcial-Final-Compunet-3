// TODO Reto 3: Client Component con useActionState ligado a createProgramAction.
// Los campos deben llamarse: name, code, credits
"use client";

import { createProgramAction, type ProgramFormState } from "@/app/(dashboard)/programs/new/actions";
import { Input } from "@/components/form-ui/Input";
import { SubmitButton } from "@/components/form-ui/SubmitButton";
import { useActionState } from "react";

const initialState: ProgramFormState = {};

export const ProgramForm = () => {
  const [state, formAction, pending] = useActionState(
    createProgramAction,
    initialState
  );

  return (
    <form action={formAction} className="grid max-w-md gap-4">
      <Input label="Nombre" name="name" minLength={3} required />
      <Input
        label="Código"
        name="code"
        minLength={3}
        maxLength={6}
        pattern="[A-Z]{3,6}"
        required
      />
      <Input
        label="Créditos"
        name="credits"
        type="number"
        min={1}
        step={1}
        required
      />
      {state.error && (
        <p role="alert" className="text-sm text-red-600">
          {state.error}
        </p>
      )}
      <SubmitButton pending={pending} pendingText="Creando programa...">
        Crear programa
      </SubmitButton>
    </form>
  );
};
