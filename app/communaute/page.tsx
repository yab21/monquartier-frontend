import { title } from "@/components/primitives";

export default function CommunautePage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>Communauté</h1>
      <p className="text-default-600 mt-4">
        Espace d&apos;échange entre commerçants de la commune.
      </p>
    </div>
  );
}
