import Image from "next/image";
import Link from "next/link";
import { propertyPhotos, Property } from "@/domain/entities/property";
import { formatArea, formatPrice } from "@/presentation/formatters/property-format";
import {
  propertyWhatsAppMessage,
  whatsappUrl,
} from "@/presentation/whatsapp";
import { WhatsAppButton } from "./WhatsAppButton";

type Props = {
  property: Property;
};

export function PropertyCard({ property }: Props) {
  const photos = propertyPhotos(property);

  return (
    <article className="group flex flex-col overflow-hidden border border-line bg-paper transition duration-300 hover:-translate-y-1 hover:border-ink/25">
      <Link href={`/imoveis/${property.id}`} className="relative aspect-[4/3] overflow-hidden bg-mist">
        <Image
          src={property.imageUrl}
          alt={property.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition duration-700 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 bg-ink/85 px-2.5 py-1 text-[11px] uppercase tracking-[0.14em] text-white backdrop-blur-sm">
          {property.type === "venda" ? "Venda" : "Aluguel"}
        </span>
        {photos.length > 1 && (
          <span className="absolute bottom-3 right-3 bg-ink/80 px-2 py-1 text-[11px] text-white">
            {photos.length} fotos
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <p className="text-xs uppercase tracking-[0.16em] text-brass">
          {property.location}
        </p>
        <Link href={`/imoveis/${property.id}`}>
          <h3 className="font-display text-xl leading-snug text-ink transition hover:text-accent">
            {property.title}
          </h3>
        </Link>
        <p className="line-clamp-2 text-sm leading-relaxed text-ink-soft">
          {property.description}
        </p>

        <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-2">
          <p className="text-lg font-medium text-accent">
            {formatPrice(property.price, property.type)}
          </p>
          <p className="text-xs text-ink-soft">
            {property.bedrooms} dorm · {property.bathrooms} ban ·{" "}
            {formatArea(property.area)}
          </p>
        </div>

        <div className="mt-1 grid grid-cols-2 gap-2">
          <Link
            href={`/imoveis/${property.id}`}
            className="inline-flex items-center justify-center border border-line px-3 py-2.5 text-sm tracking-wide text-ink transition hover:border-ink"
          >
            Ver fotos
          </Link>
          <WhatsAppButton
            href={whatsappUrl(
              propertyWhatsAppMessage(property.title, property.location),
            )}
            variant="soft"
            className="w-full px-3"
          >
            WhatsApp
          </WhatsAppButton>
        </div>
      </div>
    </article>
  );
}
