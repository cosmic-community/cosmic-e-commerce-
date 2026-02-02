# Cosmic E-Commerce Store

![E-Commerce Store](https://imgix.cosmicjs.com/ed973eb0-004d-11f1-9829-cdfc44c072d3-photo-1489987707025-afc232f7ea0f-1770047004422.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A modern, lightning-fast e-commerce storefront built with Astro and powered by Cosmic. Browse products by collection, view detailed product pages, and read customer reviews - all with exceptional performance.

## Features

- ⚡ **Astro Static Site Generation** - Pre-rendered pages for maximum performance
- 🛍️ **Product Catalog** - Browse all products with filtering by collection
- 📁 **Collection Pages** - Dedicated pages for each product category
- ⭐ **Customer Reviews** - Display ratings and verified purchase reviews
- 📱 **Fully Responsive** - Beautiful on all devices
- 🖼️ **Optimized Images** - Automatic imgix optimization
- 🎨 **Modern Design** - Clean UI with Tailwind CSS
- 🔍 **SEO Ready** - Meta tags and structured data included

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6980c57b912368bd12218f1b&clone_repository=6980cdfd912368bd122199a5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Design a content model for an e-commerce store with products, collections, and customer reviews"

### Code Generation Prompt

> "Set up an Astro website powered by my existing content"

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies

- [Astro](https://astro.build/) - Static Site Generator
- [Cosmic](https://www.cosmicjs.com/) - Headless CMS
- [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS
- [TypeScript](https://www.typescriptlang.org/) - Type Safety

## Getting Started

### Prerequisites

- [Bun](https://bun.sh/) (recommended) or Node.js 18+
- A Cosmic account with your e-commerce content

### Installation

1. Clone this repository
2. Install dependencies:

```bash
bun install
```

3. Create a `.env` file with your Cosmic credentials:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Start the development server:

```bash
bun run dev
```

5. Open [http://localhost:4321](http://localhost:4321) in your browser

## Cosmic SDK Examples

### Fetching Products

```typescript
import { cosmic } from '../lib/cosmic'

const { objects: products } = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Products by Collection

```typescript
const { objects: products } = await cosmic.objects
  .find({ 
    type: 'products',
    'metadata.collection': collectionId 
  })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)
```

### Fetching Reviews for a Product

```typescript
const { objects: reviews } = await cosmic.objects
  .find({ 
    type: 'reviews',
    'metadata.product': productId 
  })
  .props(['id', 'title', 'metadata'])
  .depth(1)
```

## Cosmic CMS Integration

This application uses three object types from your Cosmic bucket:

### Collections
- **Name** (text) - Collection title
- **Description** (textarea) - Collection description
- **Featured Image** (file) - Hero image for the collection

### Products
- **Name** (text) - Product name
- **Description** (markdown) - Full product description
- **Price** (number) - Product price
- **Images** (files) - Product image gallery
- **Collection** (object) - Link to collection
- **In Stock** (switch) - Availability status

### Reviews
- **Product** (object) - Link to reviewed product
- **Customer Name** (text) - Reviewer name
- **Rating** (select-dropdown) - 1-5 star rating
- **Comment** (textarea) - Review text
- **Verified Purchase** (switch) - Purchase verification

## Deployment

### Vercel

```bash
bun run build
```

Deploy the `dist` folder to Vercel with the following environment variables:
- `COSMIC_BUCKET_SLUG`
- `COSMIC_READ_KEY`

### Netlify

1. Connect your repository to Netlify
2. Set build command: `bun run build`
3. Set publish directory: `dist`
4. Add environment variables in Netlify dashboard

<!-- README_END -->