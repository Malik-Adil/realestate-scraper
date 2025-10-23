import { Module } from '@nestjs/common';
import { ScrapeModule } from './scrape/scrape.module';

@Module({
  imports: [ScrapeModule],
  controllers: [],
  providers: [],
})
export class AppModule {}
