# 🛢️ Olio Mart - Premium Edible Oil E-Commerce Store

![App Preview](https://imgix.cosmicjs.com/513b1470-caf5-11f0-9b9e-d3002d31cfb0-photo-1607013251379-e6eecfffe234-1764181542232.jpg?w=1200&h=300&fit=crop&auto=format,compress)

A sophisticated e-commerce platform for premium edible oils, built with Next.js 16 and powered by Cosmic CMS. Features complete shopping functionality including product browsing, collections, customer reviews, user authentication, cart management, and secure checkout.

## ✨ Features

- **🛒 Full E-Commerce Functionality**: Complete shopping cart, checkout, and order management
- **🔐 User Authentication**: Secure JWT-based authentication with login/signup
- **⭐ Customer Reviews**: 5-star rating system with verified purchase badges
- **📦 Product Management**: Detailed product pages with nutritional info and certifications
- **🏷️ Smart Collections**: Organized categories for easy product discovery
- **🎯 Featured Banners**: Dynamic promotional banners with active status control
- **📱 Responsive Design**: Mobile-first approach with Tailwind CSS
- **🔍 Product Search**: Real-time search functionality across catalog
- **📄 Static Pages**: About Us, Shipping Policy with footer integration
- **💳 Checkout Flow**: Complete checkout with shipping and payment information

## 🎨 Design Highlights

- Modern e-commerce UI with professional product cards
- High-quality imagery optimized with imgix
- Trust indicators and security badges
- Intuitive navigation with mega menu
- Product quick-view functionality
- Cart sidebar with real-time updates
- Mobile-optimized responsive layouts

## 📊 Content Integration

The application leverages your existing Cosmic CMS content structure:

- **Products Object Type**: 6 premium oil products with complete metadata
- **Collections Object Type**: 3 curated collections for product organization
- **Reviews Object Type**: Customer reviews with ratings and verification
- **Featured Banners Object Type**: Promotional banners with CTAs
- **Pages Object Type**: Static content pages with footer links

All content is dynamically fetched from Cosmic CMS with real-time updates.

## 🚀 Technologies Used

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript
- **Styling**: Tailwind CSS with custom design system
- **CMS**: Cosmic CMS for content management
- **Authentication**: JWT tokens with bcryptjs
- **Image Optimization**: Imgix for responsive images
- **Icons**: Lucide React for UI icons
- **Package Manager**: Bun for fast installation

## 📋 Prerequisites

- Node.js 18+ or Bun
- A Cosmic account with the Olio Mart bucket
- Environment variables (see below)

## 🔧 Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd olio-mart
```

2. **Install dependencies**
```bash
bun install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
JWT_SECRET=your-jwt-secret-key-minimum-32-characters
```

4. **Run the development server**
```bash
bun run dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Cosmic SDK Examples

### Fetching Products with Collections

```typescript
import { cosmic } from '@/lib/cosmic'

export async function getProducts() {
  try {
    const response = await cosmic.objects
      .find({ type: 'products' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1) // Include collection details

    return response.objects
  } catch (error) {
    if (error.status === 404) {
      return []
    }
    throw error
  }
}
```

### Fetching Reviews for a Product

```typescript
export async function getProductReviews(productId: string) {
  try {
    const response = await cosmic.objects
      .find({ 
        type: 'reviews',
        'metadata.product': productId,
        'metadata.approved': true 
      })
      .props(['id', 'title', 'metadata'])
      .depth(1)

    return response.objects
  } catch (error) {
    if (error.status === 404) {
      return []
    }
    throw error
  }
}
```

### Creating a Review

```typescript
export async function createReview(reviewData: ReviewFormData) {
  try {
    const response = await cosmic.objects.insertOne({
      type: 'reviews',
      title: `Review for ${reviewData.productTitle}`,
      metadata: {
        product: reviewData.productId,
        customer_name: reviewData.customerName,
        customer_email: reviewData.customerEmail,
        rating: { key: reviewData.rating, value: `${reviewData.rating} Stars` },
        review_title: reviewData.reviewTitle,
        review_comment: reviewData.reviewComment,
        verified_purchase: reviewData.verifiedPurchase,
        review_date: new Date().toISOString().split('T')[0],
        approved: false // Requires admin approval
      }
    })
    
    return response.object
  } catch (error) {
    throw new Error('Failed to create review')
  }
}
```

## 🧩 Cosmic CMS Integration

This application uses Cosmic CMS as a headless CMS for all content management:

- **Content Types**: Products, Collections, Reviews, Featured Banners, Pages
- **Real-time Updates**: Content changes in Cosmic instantly reflect in the app
- **Image Optimization**: Automatic image optimization via imgix
- **Rich Metadata**: Complete product information including nutritional data
- **Relationship Management**: Products linked to collections via object metafields

All content is managed through the Cosmic dashboard at [cosmicjs.com](https://www.cosmicjs.com).

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6927445ec5646c2bd110abe4&clone_repository=692748ecc5646c2bd110ac5f)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Design a content model for an edible oil e-commerce store with products, collections, and customer reviews and all the things like authentication , payment , delivery and all the things with complete fronted using html , css  and javascript and backend with node js , express and use mysql for database"

### Code Generation Prompt

> Based on the content model I created for "Design a content model for an edible oil e-commerce store with products, collections, and customer reviews and all the things like authentication , payment , delivery and all the things with complete fronted using html , css  and javascript and backend with node js , express and use mysql for database", now build a complete web application that showcases this content. Include a modern, responsive design with proper navigation, content display, and user-friendly interface.

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## 🚀 Deployment

### Deploy to Vercel

1. Push your code to GitHub
2. Import your repository in Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Environment Variables for Production

Make sure to set these in your hosting platform:

```env
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
JWT_SECRET=your-secure-jwt-secret-minimum-32-characters
```

## 📖 Documentation

For more information about the technologies used:

- [Next.js Documentation](https://nextjs.org/docs)
- [Cosmic CMS Documentation](https://www.cosmicjs.com/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)

## 🤝 Support

For questions or issues:
- Check the [Cosmic Documentation](https://www.cosmicjs.com/docs)
- Visit the [Cosmic Community](https://www.cosmicjs.com/community)

---

Built with ❤️ using [Cosmic CMS](https://www.cosmicjs.com)

<!-- README_END -->