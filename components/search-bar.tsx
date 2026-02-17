"use client";

import { Input } from "@heroui/input";
import { Select, SelectItem } from "@heroui/select";

import { SearchIcon } from "@/components/icons";

const villes = [
  { nom: "Abidjan", slug: "abidjan" },
  { nom: "Bouaké", slug: "bouake" },
  { nom: "Yamoussoukro", slug: "yamoussoukro" },
  { nom: "San-Pédro", slug: "san-pedro" },
  { nom: "Daloa", slug: "daloa" },
  { nom: "Korhogo", slug: "korhogo" },
  { nom: "Man", slug: "man" },
  { nom: "Gagnoa", slug: "gagnoa" },
  { nom: "Divo", slug: "divo" },
  { nom: "Abengourou", slug: "abengourou" },
];

export const SearchBar = () => {
  return (
    <div className="w-full max-w-2xl flex flex-col sm:flex-row gap-3">
      <Select
        aria-label="Choisir une ville"
        className="sm:max-w-[200px]"
        placeholder="Toutes les villes"
        size="lg"
        variant="flat"
      >
        {villes.map((ville) => (
          <SelectItem key={ville.slug}>{ville.nom}</SelectItem>
        ))}
      </Select>
      <Input
        aria-label="Rechercher un commerce ou service"
        classNames={{
          inputWrapper: "bg-default-100 h-14",
          input: "text-base",
        }}
        labelPlacement="outside"
        placeholder="Que cherchez-vous ? (boulangerie, plombier, coiffeur...)"
        size="lg"
        startContent={
          <SearchIcon className="text-default-400 pointer-events-none flex-shrink-0" />
        }
        type="search"
      />
    </div>
  );
};
