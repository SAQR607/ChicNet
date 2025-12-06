# ChicNest E-Commerce Platform - Design Guidelines

## Design Approach
**Reference-Based**: Amazon-inspired e-commerce experience with ChicNest branding. Draw from Amazon's proven patterns for product discovery, cart functionality, and checkout flow while incorporating the luxurious teal and rose gold identity.

## Brand Colors
- **Primary Teal**: #008B8B (navigation, primary buttons, accent elements)
- **Rose Gold**: #B76E79 (secondary buttons, highlights, badges, hover states)
- **Supporting Palette**: White (#FFFFFF), light grays (#F5F5F5, #E5E5E5), dark text (#1A1A1A)

## Typography
- **Primary Font**: Inter or Roboto (Google Fonts)
- **Hierarchy**:
  - Hero/Headers: 3xl-5xl, bold (700-800)
  - Product Titles: lg-xl, semi-bold (600)
  - Body/Descriptions: base-sm, regular (400)
  - Prices: xl-2xl, bold (700)
  - Labels/Meta: xs-sm, medium (500)

## Layout System
**Spacing Units**: Tailwind 2, 4, 6, 8, 12, 16 for consistent rhythm
- Container: max-w-7xl with px-4 md:px-6 lg:px-8
- Section padding: py-8 md:py-12 lg:py-16
- Card gaps: gap-4 md:gap-6
- Grid layouts: 2-4 columns responsive (grid-cols-2 md:grid-cols-3 lg:grid-cols-4)

## Core Components

### Navigation Header
- Sticky top header with teal background
- ChicNest logo (from provided image) on left
- Central search bar with rounded edges (max-w-2xl)
- Right section: account icon, cart icon with item count badge (rose gold)
- Secondary nav bar: category links (Fashion, Home & Living, Accessories, Electronics, Beauty, etc.)
- Height: 16-20 units

### Product Grid
- Responsive 2-4 column grid
- Product cards with white background, subtle shadow on hover
- Card structure: Square product image, brand name (text-sm), product title (2 lines max, text-ellipsis), star rating, price (bold, teal), rose gold "Add to Cart" button
- Spacing: p-4, gap-6

### Product Detail Page
- Two-column layout (md:grid-cols-2)
- Left: Large product image gallery with thumbnails below
- Right: Product info stack - brand, title, rating count, price (text-3xl), variant selectors, quantity selector, prominent "Add to Cart" button (teal with rose gold hover)
- Below: Tabbed sections for Description, Specifications, Reviews

### Shopping Cart
- Slide-in drawer from right or dedicated page
- Line items with thumbnail, title, price, quantity controls, remove button
- Subtotal section with teal "Proceed to Checkout" button
- Empty cart state with shopping suggestions

### Homepage Sections
1. **Hero Carousel**: Full-width rotating banners (h-96) showcasing deals/collections with blurred-background CTAs
2. **Featured Categories**: 4-6 category cards with images and overlay text
3. **Trending Products**: Horizontal scrollable product carousel
4. **Shop by Collection**: Grid of curated collections with large images
5. **Customer Favorites**: Product grid of top-rated items

### Footer
- Dark background (#2A2A2A)
- Multi-column layout: About ChicNest, Customer Service, Quick Links, Social Media
- Newsletter signup with rose gold submit button
- Payment icons and trust badges
- Copyright and legal links

## Images
- **Hero**: Use lifestyle/shopping imagery (3-4 rotating banners showing fashion, home goods, lifestyle products)
- **Category Cards**: Representative product photography for each category
- **Product Images**: Clean, white-background product shots (primary) + lifestyle context shots (secondary)
- **Collection Banners**: Styled flat-lays and curated arrangements
- All images should convey premium quality matching the rose gold and teal luxury positioning

## Interactions
- Hover states: Subtle scale (scale-105) on product cards, color shifts on buttons
- Add to cart: Brief success animation/toast notification
- Search: Dropdown suggestions as user types
- Minimal animations - focus on smooth transitions (duration-200)

## Accessibility
- Consistent tab navigation
- ARIA labels on all interactive elements
- Sufficient color contrast (teal passes WCAG AA on white)
- Focus indicators on all form inputs and buttons