import Image from "next/image";
import { Button } from "@heroui/button";
import { Card, CardBody, CardFooter } from "@heroui/card";
import { Chip } from "@heroui/chip";
import NextLink from "next/link";

import { title, subtitle } from "@/components/primitives";
import { SearchBar } from "@/components/search-bar";

const villes = [
  { nom: "Abidjan", slug: "abidjan", commerces: 156 },
  { nom: "Bouaké", slug: "bouake", commerces: 42 },
  { nom: "Yamoussoukro", slug: "yamoussoukro", commerces: 38 },
  { nom: "San-Pédro", slug: "san-pedro", commerces: 27 },
  { nom: "Daloa", slug: "daloa", commerces: 24 },
  { nom: "Korhogo", slug: "korhogo", commerces: 21 },
  { nom: "Man", slug: "man", commerces: 18 },
  { nom: "Gagnoa", slug: "gagnoa", commerces: 15 },
  { nom: "Divo", slug: "divo", commerces: 12 },
  { nom: "Abengourou", slug: "abengourou", commerces: 10 },
];

const vitrineMock = [
  {
    id: "1",
    image: "https://picsum.photos/seed/pain/400/300",
    produit: "Pain au levain tradition",
    commerceId: "1",
    commerceNom: "Boulangerie du Centre",
    ville: "Abidjan",
  },
  {
    id: "2",
    image: "https://picsum.photos/seed/coiffure/400/300",
    produit: "Coupe & brushing",
    commerceId: "2",
    commerceNom: "Salon Élégance",
    ville: "Bouaké",
  },
  {
    id: "3",
    image: "https://picsum.photos/seed/gateau/400/300",
    produit: "Gâteau d'anniversaire sur mesure",
    commerceId: "1",
    commerceNom: "Boulangerie du Centre",
    ville: "Abidjan",
  },
  {
    id: "4",
    image: "https://picsum.photos/seed/vidange/400/300",
    produit: "Forfait vidange + contrôle",
    commerceId: "3",
    commerceNom: "Garage Rapid'Auto",
    ville: "Yamoussoukro",
  },
  {
    id: "5",
    image: "https://picsum.photos/seed/tresse/400/300",
    produit: "Tresses africaines",
    commerceId: "2",
    commerceNom: "Salon Élégance",
    ville: "Bouaké",
  },
  {
    id: "6",
    image: "https://picsum.photos/seed/croissant/400/300",
    produit: "Viennoiseries du matin",
    commerceId: "1",
    commerceNom: "Boulangerie du Centre",
    ville: "Abidjan",
  },
];

const categories = [
  { emoji: "🍞", nom: "Alimentation", slug: "alimentation" },
  { emoji: "🍽️", nom: "Restauration", slug: "restauration" },
  { emoji: "👗", nom: "Mode & Vêtements", slug: "mode" },
  { emoji: "🏠", nom: "Maison & Déco", slug: "maison" },
  { emoji: "💇", nom: "Beauté & Bien-être", slug: "beaute" },
  { emoji: "🔧", nom: "Artisans", slug: "artisans" },
  { emoji: "🏥", nom: "Santé", slug: "sante" },
  { emoji: "🚗", nom: "Automobile", slug: "automobile" },
  { emoji: "🐾", nom: "Animaux", slug: "animaux" },
  { emoji: "🎨", nom: "Loisirs & Culture", slug: "loisirs" },
  { emoji: "🛒", nom: "Supermarchés", slug: "supermarches" },
  { emoji: "📚", nom: "Éducation", slug: "education" },
];

const commercesMock = [
  {
    id: "1",
    nom: "Boulangerie du Centre",
    categorie: "Alimentation",
    description: "Pains artisanaux, viennoiseries et sandwichs frais.",
    ville: "Abidjan",
    ouvert: true,
  },
  {
    id: "2",
    nom: "Salon Élégance",
    categorie: "Beauté & Bien-être",
    description: "Coiffure homme et femme, soins capillaires.",
    ville: "Bouaké",
    ouvert: true,
  },
  {
    id: "3",
    nom: "Garage Rapid'Auto",
    categorie: "Automobile",
    description: "Réparation, entretien et contrôle technique.",
    ville: "Yamoussoukro",
    ouvert: false,
  },
];

export default function Home() {
  return (
    <section className="flex flex-col items-center gap-12 py-8 md:py-10">
      {/* Hero */}
      <div className="inline-block max-w-2xl text-center">
        <span className={title()}>Trouvez les </span>
        <span className={title({ color: "orange" })}>commerces&nbsp;</span>
        <span className={title()}>près de </span>
        <span className={title({ color: "green" })}>chez vous</span>
        <div className={subtitle({ class: "mt-4" })}>
          L&apos;annuaire qui connecte habitants et commerçants partout en
          Côte d&apos;Ivoire.
        </div>
      </div>

      {/* Barre de recherche + sélecteur de ville */}
      <SearchBar />

      {/* Villes populaires */}
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Explorez par ville
        </h2>
        <div className="flex flex-wrap justify-center gap-3">
          {villes.map((ville) => (
            <NextLink key={ville.slug} href={`/services?ville=${ville.slug}`}>
              <Chip
                className="cursor-pointer hover:scale-105 transition-transform"
                color="primary"
                size="lg"
                variant="flat"
              >
                {ville.nom} ({ville.commerces})
              </Chip>
            </NextLink>
          ))}
        </div>
      </div>

      {/* Vitrine du quartier */}
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Vitrine du quartier
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-3 gap-4">
          {vitrineMock.map((item) => (
            <NextLink key={item.id} href={`/commerce/${item.commerceId}`}>
              <Card isPressable className="hover:scale-[1.02] transition-transform">
                <CardBody className="p-0 overflow-hidden">
                  <Image
                    alt={item.produit}
                    className="object-cover w-full h-48"
                    height={300}
                    src={item.image}
                    width={400}
                  />
                </CardBody>
                <CardFooter className="flex flex-col items-start px-4 py-3">
                  <p className="font-semibold text-sm">{item.produit}</p>
                  <p className="text-xs text-default-500">
                    {item.commerceNom} — {item.ville}
                  </p>
                </CardFooter>
              </Card>
            </NextLink>
          ))}
        </div>
      </div>

      {/* Catégories */}
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Explorer par catégorie
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
          {categories.map((cat) => (
            <NextLink key={cat.slug} href={`/services?categorie=${cat.slug}`}>
              <Card
                isPressable
                className="hover:scale-105 transition-transform"
              >
                <CardBody className="text-center py-6">
                  <span className="text-3xl mb-2 block">{cat.emoji}</span>
                  <span className="text-sm font-medium">{cat.nom}</span>
                </CardBody>
              </Card>
            </NextLink>
          ))}
        </div>
      </div>

      {/* Derniers inscrits */}
      <div className="w-full max-w-5xl">
        <h2 className="text-2xl font-semibold mb-6 text-center">
          Derniers commerces inscrits
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {commercesMock.map((commerce) => (
            <NextLink key={commerce.id} href={`/commerce/${commerce.id}`}>
              <Card isPressable className="h-full">
                <CardBody className="p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg font-semibold">{commerce.nom}</h3>
                    <Chip
                      color={commerce.ouvert ? "success" : "default"}
                      size="sm"
                      variant="flat"
                    >
                      {commerce.ouvert ? "Ouvert" : "Fermé"}
                    </Chip>
                  </div>
                  <p className="text-sm text-default-500 mb-1">
                    {commerce.categorie}
                  </p>
                  <p className="text-xs text-primary mb-3">
                    {commerce.ville}
                  </p>
                  <p className="text-default-700">{commerce.description}</p>
                </CardBody>
              </Card>
            </NextLink>
          ))}
        </div>
      </div>

      {/* CTA inscription */}
      <div className="text-center py-8">
        <h2 className="text-2xl font-semibold mb-4">
          Vous êtes commerçant ?
        </h2>
        <p className="text-default-600 mb-6">
          Inscrivez votre commerce gratuitement et gagnez en visibilité auprès
          des habitants de votre ville.
        </p>
        <Button
          as={NextLink}
          color="primary"
          href="/inscrire"
          size="lg"
          variant="shadow"
        >
          Inscrire mon commerce gratuitement
        </Button>
      </div>
    </section>
  );
}
