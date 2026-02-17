import { title } from "@/components/primitives";

export default function InscrirePage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>Inscrire mon commerce</h1>
      <p className="text-default-600 mt-4">
        Formulaire d&apos;inscription pour les commerçants.
      </p>
    </div>
  );
}
