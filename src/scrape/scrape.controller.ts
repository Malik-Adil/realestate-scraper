import { Body, Controller, Post, BadRequestException } from '@nestjs/common';
import { ScrapeService } from './scrape.service';
import { ScrapeRequestDto } from './dto/scrape-request.dto';
import { ScrapeResponseDto } from './dto/scrape-response.dto';

@Controller('scrape')
export class ScrapeController {
  constructor(private readonly scrapeService: ScrapeService) {}

  @Post()
  async scrape(@Body() body: ScrapeRequestDto): Promise<ScrapeResponseDto> {
    if (!body || !body.url)
      throw new BadRequestException('Missing url in body');
    return this.scrapeService.scrapeUrl(body.url, body.userAgent);
  }
}
