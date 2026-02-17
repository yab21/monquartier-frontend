import { title } from "@/components/primitives";

export default function ServicesPage() {
  return (
    <div>
      <h1 className={title({ size: "sm" })}>Services</h1>
      <p className="text-default-600 mt-4">
        Retrouvez tous les commerces et services, filtrez par ville et
        catégorie.
      </p>
    </div>
  );
}
