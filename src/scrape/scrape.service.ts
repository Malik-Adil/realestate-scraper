import { Injectable, Logger } from '@nestjs/common';
import * as puppeteer from 'puppeteer';
import { ScrapeResponseDto } from './dto/scrape-response.dto';

@Injectable()
export class ScrapeService {
  private readonly logger = new Logger(ScrapeService.name);

  // Keep one browser instance alive for speed
  private browser: puppeteer.Browser | null = null;

  private async getBrowser() {
    if (this.browser) return this.browser;

      this.browser = await puppeteer.launch({
        headless: true,
        args: ['--no-sandbox', '--disable-setuid-sandbox'],
        executablePath: process.env.CHROME_EXECUTABLE_PATH || undefined,
      });

    return this.browser;
  }

  async scrapeUrl(url: string, userAgent?: string): Promise<ScrapeResponseDto> {
    const browser = await this.getBrowser();
    const page = await browser.newPage();

    await page.setDefaultNavigationTimeout(30000);
    await page.setUserAgent(
      userAgent ||
        'Mozilla/5.0 (compatible; PropertyScraper/1.0; +https://github.com/yourusername)',
    );

    try {
      this.logger.log(`Navigating to ${url}`);
      const response = await page.goto(url, { waitUntil: 'domcontentloaded' });

      if (!response || !response.ok()) {
        this.logger.warn(`Non-OK status: ${response?.status()}`);
      }

        await new Promise(resolve => setTimeout(resolve, 1000));

      const data = await page.evaluate(() => {
        // Helper to get meta content
        const getMeta = (name: string) => {
          const el =
            document.querySelector(`meta[name="${name}"]`) ||
            document.querySelector(`meta[property="${name}"]`);
          return el ? el.getAttribute('content') || '' : '';
        };

        const title =
          getMeta('og:title') || document.title || document.querySelector('h1')?.textContent || '';
        
        // Get short description from meta tags
        const shortDescription =
          getMeta('og:description') ||
          document.querySelector('meta[name="description"]')?.getAttribute('content') ||
          '';

        // Get long description from article content
        let description = '';
        const article = document.querySelector('article');
        if (article) {
          // Get all paragraphs from article
          const paragraphs = Array.from(article.querySelectorAll('p'))
            .map(p => p.textContent?.trim())
            .filter(Boolean)
            .join(' ');
          
          if (paragraphs) {
            description = paragraphs;
          }
        }

        // If no article content, try to get from main content area
        if (!description) {
          const mainContent = document.querySelector('main') || document.querySelector('.content') || document.querySelector('.main-content');
          if (mainContent) {
            const paragraphs = Array.from(mainContent.querySelectorAll('p'))
              .map(p => p.textContent?.trim())
              .filter(Boolean)
              .join(' ');
            
            if (paragraphs) {
              description = paragraphs;
            }
          }
        }

        const images = Array.from(document.querySelectorAll('img'))
          .map((img) => img.getAttribute('src'))
          .filter((src): src is string => Boolean(src))
          .slice(0, 10);

        return { title, shortDescription, description, images };
      });

      await page.close();

      return {
        url,
        title: data.title,
        shortDescription: data.shortDescription,
        description: data.description,
        images: data.images,
      };
    } catch (error) {
      this.logger.error(`Scraping failed: ${error.message}`);
      try {
        await page.close();
      } catch {}
      throw error;
    }
  }
}
