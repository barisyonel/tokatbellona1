import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHeader } from "@/components/page-header";
import { CollectionExplorer } from "@/components/collection-explorer";

export const metadata: Metadata = {
  title: "Koleksiyon",
  description: "Koltuk takımları, köşe takımları, yatak odası, yemek odası, genç odası ve berjer koleksiyonları.",
};

export default function CollectionPage() {
  return (
    <>
      <PageHeader
        eyebrow="Koleksiyon"
        title="Yaşamınıza uyan parçayı keşfedin"
        text="Kategori, stil ve renk filtreleriyle size en uygun tasarımı bulun. Beğendiğiniz ürünü showroom'umuzda yakından inceleyin."
      />
      <section className="mx-auto max-w-[1400px] px-5 pb-32 md:px-10">
        <Suspense fallback={<div className="h-96" />}>
          <CollectionExplorer />
        </Suspense>
      </section>
    </>
  );
}
