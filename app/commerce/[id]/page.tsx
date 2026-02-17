import { title } from "@/components/primitives";

export default function CommercePage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>Fiche commerce</h1>
      <p className="text-default-600 mt-4">
        Détails du commerce, horaires et contacts.
      </p>
    </div>
  );
}
