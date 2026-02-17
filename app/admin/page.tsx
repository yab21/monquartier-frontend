import { title } from "@/components/primitives";

export default function AdminPage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>Administration</h1>
      <p className="text-default-600 mt-4">
        Tableau de bord administrateur.
      </p>
    </div>
  );
}
