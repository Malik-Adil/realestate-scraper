export class ScrapeResponseDto {
  url?: string;
  title?: string;
  price?: string;
  address?: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  area?: string | null;
  shortDescription?: string;
  description?: string;
  images: string[];
  raw?: any; // optional raw payload for debugging
}
