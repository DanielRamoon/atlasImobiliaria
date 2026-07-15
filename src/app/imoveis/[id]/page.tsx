import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { PropertyGallery } from "@/components/PropertyGallery";
import { WhatsAppButton, WhatsAppFloat } from "@/components/WhatsAppButton";
import { propertyPhotos } from "@/domain/entities/property";
import { getContainer } from "@/infrastructure/composition/container";
import { formatArea, formatPrice } from "@/presentation/formatters/property-format";
import {
  propertyWhatsAppMessage,
  whatsappUrl,
} from "@/presentation/whatsapp";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  try {
    const { getPropertyById } = getContainer();
    const property = await getPropertyById.execute(id);
    return {
      title: `${property.title} — Atlas Imobiliária`,
      description: property.description,
    };
  } catch {
    return { title: "Imóvel — Atlas Imobiliária" };
  }
}

export default async function PropertyPage({ params }: Props) {
  const { id } = await params;
  const { getPropertyById } = getContainer();

  let property;
  try {
    property = await getPropertyById.execute(id);
  } catch {
    notFound();
  }

  const photos = propertyPhotos(property);

  return (
    <>
      <Header />
      <main className="bg-paper pt-24 pb-20 md:pt-28">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <Link
            href="/#imoveis"
            className="text-sm text-ink-soft transition hover:text-ink"
          >
            ← Voltar aos imóveis
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-[1.3fr_0.9fr] lg:items-start">
            <PropertyGallery images={photos} title={property.title} />

            <div>
              <p className="text-xs uppercase tracking-[0.16em] text-brass">
                {property.type === "venda" ? "Venda" : "Aluguel"} ·{" "}
                {property.location}
              </p>
              <h1 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl">
                {property.title}
              </h1>
              <p className="mt-4 text-2xl font-medium text-accent">
                {formatPrice(property.price, property.type)}
              </p>
              <p className="mt-2 text-sm text-ink-soft">
                {property.bedrooms} dormitórios · {property.bathrooms} banheiros ·{" "}
                {formatArea(property.area)}
              </p>
              <p className="mt-6 text-base leading-relaxed text-ink-soft">
                {property.description}
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <WhatsAppButton
                  href={whatsappUrl(
                    propertyWhatsAppMessage(property.title, property.location),
                  )}
                  className="w-full sm:w-auto"
                >
                  Falar no WhatsApp
                </WhatsAppButton>
                <Link
                  href="/#contato"
                  className="inline-flex items-center justify-center border border-line px-5 py-2.5 text-sm tracking-wide text-ink transition hover:border-ink"
                >
                  Outros contatos
                </Link>
              </div>

              {photos.length > 1 && (
                <p className="mt-6 text-sm text-ink-soft">
                  {photos.length} fotos disponíveis — clique na imagem para ampliar.
                </p>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  );
}
