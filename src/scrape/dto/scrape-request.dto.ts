import { IsUrl, IsString, IsOptional } from 'class-validator';

export class ScrapeRequestDto {
  @IsUrl({ require_tld: false })
  url: string;

  @IsOptional()
  @IsString()
  userAgent?: string;
}
