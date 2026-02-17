import { title } from "@/components/primitives";

export default function MonEspacePage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>Mon espace</h1>
      <p className="text-default-600 mt-4">
        Gérez votre fiche commerce depuis cet espace.
      </p>
    </div>
  );
}
