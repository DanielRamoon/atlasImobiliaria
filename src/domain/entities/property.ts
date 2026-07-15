export type PropertyType = "venda" | "aluguel";

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: PropertyType;
  bedrooms: number;
  bathrooms: number;
  area: number;
  location: string;
  imageUrl: string;
  gallery: string[];
  featured: boolean;
  createdAt: string;
}

export type PropertyInput = Omit<Property, "id" | "createdAt">;

export function buildProperty(
  input: PropertyInput,
  id: string,
  createdAt: string,
): Property {
  return { ...input, id, createdAt };
}

export function propertyPhotos(property: Pick<Property, "imageUrl" | "gallery">): string[] {
  const extras = property.gallery ?? [];
  return [property.imageUrl, ...extras.filter((url) => url && url !== property.imageUrl)];
}
