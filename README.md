# Real Estate Scraper

A NestJS-based web scraping service for extracting real estate property information from various websites using Puppeteer.

## Description

This application provides a REST API endpoint to scrape real estate property data from URLs. It extracts information such as property title, price, address, bedrooms, bathrooms, area, descriptions, and images.

## Features

- 🏠 Extract real estate property data from web pages
- 🖼️ Collect property images
- 📍 Parse address and location information
- 💰 Extract pricing information
- 🛏️ Parse bedroom and bathroom counts
- 📏 Extract property area/size information
- 📝 Get property descriptions
- 🔧 Built with NestJS and Puppeteer for reliable scraping

## Prerequisites

- Node.js (v18 or higher)
- pnpm (recommended) or npm

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd realstate-scraper
```

2. Install dependencies:
```bash
pnpm install
```

## Running the Application

### Development Mode
```bash
# Start the application in development mode with hot reload
pnpm run start:dev
```

### Production Mode
```bash
# Build the application
pnpm run build

# Start in production mode
pnpm run start:prod
```

### Debug Mode
```bash
# Start with debugging enabled
pnpm run start:debug
```

The application will start on `http://localhost:3000` by default.

## API Usage

### Scrape Real Estate Data

**Endpoint:** `POST /scrape`

**Request Body:**
```json
{
  "url": "https://example-real-estate-site.com/property/123",
  "userAgent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36" // optional
}
```

**Response:**
```json
{
  "url": "https://example-real-estate-site.com/property/123",
  "title": "Beautiful 3-Bedroom House",
  "price": "$500,000",
  "address": "123 Main Street, City, State",
  "bedrooms": 3,
  "bathrooms": 2,
  "area": "1,500 sq ft",
  "shortDescription": "Stunning family home with modern amenities",
  "description": "This beautiful 3-bedroom house features...",
  "images": [
    "https://example.com/image1.jpg",
    "https://example.com/image2.jpg"
  ]
}
```

## Example Usage

### Using curl
```bash
curl -X POST http://localhost:3000/scrape \
  -H "Content-Type: application/json" \
  -d '{
    "url": "https://example-real-estate-site.com/property/123"
  }'
```

### Using JavaScript/Node.js
```javascript
const response = await fetch('http://localhost:3000/scrape', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    url: 'https://example-real-estate-site.com/property/123'
  })
});

const data = await response.json();
console.log(data);
```

### Using Python
```python
import requests

url = "http://localhost:3000/scrape"
payload = {
    "url": "https://example-real-estate-site.com/property/123"
}

response = requests.post(url, json=payload)
data = response.json()
print(data)
```

## Request Parameters

| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| `url` | string | Yes | The URL of the real estate property page to scrape |
| `userAgent` | string | No | Custom user agent string for the browser request |

## Response Fields

| Field | Type | Description |
|-------|------|-------------|
| `url` | string | The scraped URL |
| `title` | string | Property title |
| `price` | string | Property price |
| `address` | string | Property address |
| `bedrooms` | number | Number of bedrooms |
| `bathrooms` | number | Number of bathrooms |
| `area` | string | Property area/size |
| `shortDescription` | string | Brief property description |
| `description` | string | Detailed property description |
| `images` | string[] | Array of property image URLs |

## Testing

```bash
# Run unit tests
pnpm run test

# Run e2e tests
pnpm run test:e2e

# Run tests with coverage
pnpm run test:cov
```

## Development

```bash
# Format code
pnpm run format

# Lint code
pnpm run lint
```

## Error Handling

The API returns appropriate HTTP status codes:
- `200` - Success
- `400` - Bad Request (missing or invalid URL)
- `500` - Internal Server Error

## Dependencies

- **NestJS** - Progressive Node.js framework
- **Puppeteer** - Headless Chrome automation
- **class-validator** - Request validation
- **class-transformer** - Object transformation
- **helmet** - Security middleware
- **@nestjs/throttler** - Rate limiting

## License

This project is licensed under the MIT License.