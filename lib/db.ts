import fs from 'fs';
import path from 'path';
import { DatabaseSchema, Product, Category, Tag, MediaItem, SearchHistoryItem, ClickLog, SiteSettings, AdminUser, ContactMessage } from './types';
import { hashPassword } from './auth';

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'affilivault-db.json');

// Default initial data for seeding
function getInitialData(): DatabaseSchema {
  const now = new Date().toISOString();
  
  const categories: Category[] = [
    {
      id: 'cat-tech',
      name: 'Technology',
      slug: 'technology',
      description: 'Laptops, tablets, smart accessories, and cutting-edge personal tech.',
      icon: 'Laptop',
      image_url: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 1,
    },
    {
      id: 'cat-electronics',
      name: 'Electronics & Audio',
      slug: 'electronics',
      description: 'Premium headphones, wireless earbuds, soundbars, and high-fidelity audio.',
      icon: 'Headphones',
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 2,
    },
    {
      id: 'cat-home-kitchen',
      name: 'Home & Kitchen',
      slug: 'home-kitchen',
      description: 'Smart kitchen appliances, espresso makers, air fryers, and modern home decor.',
      icon: 'Home',
      image_url: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 3,
    },
    {
      id: 'cat-gaming',
      name: 'Gaming & Setup',
      slug: 'gaming',
      description: 'Mechanical keyboards, ergonomic gaming mice, headsets, and desk accessories.',
      icon: 'Gamepad2',
      image_url: 'https://images.unsplash.com/photo-1612287233256-d71a8e9e1c2a?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 4,
    },
    {
      id: 'cat-fitness',
      name: 'Fitness & Health',
      slug: 'fitness',
      description: 'Smart fitness watches, massage guns, recovery gear, and wellness essentials.',
      icon: 'Activity',
      image_url: 'https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 5,
    },
    {
      id: 'cat-office',
      name: 'Office & Productivity',
      slug: 'office',
      description: 'Ergonomic chairs, standing desks, desk mats, and productivity powerhouses.',
      icon: 'Briefcase',
      image_url: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 6,
    },
    {
      id: 'cat-beauty',
      name: 'Beauty & Personal Care',
      slug: 'beauty',
      description: 'Smart grooming tools, precision hair stylers, skincare devices, and self-care.',
      icon: 'Sparkles',
      image_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 7,
    },
    {
      id: 'cat-fashion',
      name: 'Fashion & Wearables',
      slug: 'fashion',
      description: 'Timeless watches, minimalist backpacks, eyewear, and travel accessories.',
      icon: 'Shirt',
      image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&auto=format&fit=crop&q=80',
      is_active: true,
      display_order: 8,
    },
  ];

  const tags: Tag[] = [
    { id: 'tag-amazonfinds', name: 'amazonfinds', slug: 'amazonfinds', color: 'indigo' },
    { id: 'tag-gadgets', name: 'gadgets', slug: 'gadgets', color: 'blue' },
    { id: 'tag-tech', name: 'tech', slug: 'tech', color: 'cyan' },
    { id: 'tag-home', name: 'home', slug: 'home', color: 'emerald' },
    { id: 'tag-gaming', name: 'gaming', slug: 'gaming', color: 'purple' },
    { id: 'tag-audiophile', name: 'audiophile', slug: 'audiophile', color: 'amber' },
    { id: 'tag-desksetup', name: 'desksetup', slug: 'desksetup', color: 'rose' },
    { id: 'tag-smartliving', name: 'smartliving', slug: 'smartliving', color: 'teal' },
    { id: 'tag-productivity', name: 'productivity', slug: 'productivity', color: 'violet' },
    { id: 'tag-fitnessgoals', name: 'fitnessgoals', slug: 'fitnessgoals', color: 'orange' },
  ];

  const products: Product[] = [
    {
      id: 'prod-sony-wh1000xm5',
      title: 'Sony WH-1000XM5 Wireless Industry Leading Noise Canceling Headphones',
      slug: 'sony-wh-1000xm5-wireless-noise-canceling-headphones',
      short_description: 'Two processors and 8 microphones for unprecedented noise cancellation and crystal-clear hands-free calling.',
      description: 'The Sony WH-1000XM5 headphones rewrite the rules for distraction-free listening. Two processors control 8 microphones for unprecedented active noise cancellation and exceptional call quality. With a newly developed driver, DSEE Extreme and Hi-Res audio support, the WH-1000XM5 headphones provide awe-inspiring audio quality. Up to 30-hour battery life with quick charging (3 min charge for 3 hours of playback).',
      image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1583394838336-acd977736f90?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80'
      ],
      price: 29990,
      old_price: 34990,
      discount: 14,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B09XS7JWHH?tag=affilivault-21',
      cta_text: 'Buy on Amazon',
      badge: 'Best Seller',
      features: [
        'Industry-leading active noise cancellation with Auto NC Optimizer',
        'Magnificent sound engineered to perfection with Integrated Processor V1',
        'Crystal clear hands-free calling with 4 beamforming microphones',
        'Up to 30-hour battery life with 3-minute quick charging',
        'Ultra-comfortable lightweight design with soft fit leather'
      ],
      category_id: 'cat-electronics',
      tag_ids: ['tag-amazonfinds', 'tag-audiophile', 'tag-gadgets', 'tag-tech'],
      status: 'published',
      is_featured: true,
      is_trending: true,
      click_count: 482,
      rating: 4.8,
      rating_count: 4230,
      seo_title: 'Sony WH-1000XM5 Review & Best Amazon Deals | AffiliVault',
      seo_description: 'Discover the Sony WH-1000XM5 wireless noise cancelling headphones with 30hr battery and studio sound quality.',
      seo_keywords: 'Sony WH-1000XM5, noise canceling headphones, wireless bluetooth headphones, best audio deals',
      created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    },
    {
      id: 'prod-logitech-mx-master-3s',
      title: 'Logitech MX Master 3S Wireless Performance Mouse with Quiet Clicks',
      slug: 'logitech-mx-master-3s-wireless-performance-mouse',
      short_description: 'An iconic mouse remastered with Quiet Clicks, 8K DPI track-on-glass sensor, and MagSpeed electromagnetic scrolling.',
      description: 'Feel every single moment of your workflow with even more precision, tactility, and performance, thanks to Quiet Clicks and an 8,000 DPI track-on-glass sensor. MagSpeed Electromagnetic scrolling is precise enough to stop on a pixel and quick enough to scroll 1,000 lines in a second. Ergonomic silhouette crafted to support your palm and fingers comfortably throughout long workdays.',
      image_url: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&auto=format&fit=crop&q=80'
      ],
      price: 8995,
      old_price: 10995,
      discount: 18,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B0B117GM54?tag=affilivault-21',
      cta_text: 'View on Amazon',
      badge: "Editor's Pick",
      features: [
        '8,000 DPI optical sensor that tracks anywhere, even on glass',
        'Quiet Clicks deliver satisfying soft tactile feedback with 90% less noise',
        'MagSpeed scrolling with up to 1,000 lines per second speed',
        'Seamless multi-device Flow control across macOS and Windows',
        'USB-C quick charging lasting up to 70 days on a full charge'
      ],
      category_id: 'cat-office',
      tag_ids: ['tag-desksetup', 'tag-productivity', 'tag-gadgets'],
      status: 'published',
      is_featured: true,
      is_trending: false,
      click_count: 318,
      rating: 4.9,
      rating_count: 8520,
      seo_title: 'Logitech MX Master 3S Ergonomic Mouse Deals | AffiliVault',
      seo_description: 'Best price and review for the Logitech MX Master 3S quiet click wireless performance mouse.',
      seo_keywords: 'Logitech MX Master 3S, ergonomic mouse, wireless mouse, desk setup productivity',
      created_at: new Date(Date.now() - 12 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 12 * 86400000).toISOString(),
    },
    {
      id: 'prod-apple-ipad-air-m2',
      title: 'Apple iPad Air 11-inch (M2 Chip, Liquid Retina Display, 128GB)',
      slug: 'apple-ipad-air-11-inch-m2-chip',
      short_description: 'Supercharged by the blazing-fast M2 chip with stunning Liquid Retina display and all-day battery life.',
      description: 'The redesigned 11-inch iPad Air is supercharged by the astonishingly fast Apple M2 chip. It features a gorgeous Liquid Retina display, a new landscape camera perfect for FaceTime and video calls, and superfast Wi-Fi 6E. It works with the new Apple Pencil Pro and Magic Keyboard, so you can multitask, study, work, play, and create anywhere.',
      image_url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1561154464-82e9adf32764?w=800&auto=format&fit=crop&q=80'
      ],
      price: 57900,
      old_price: 59900,
      discount: 3,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B0D3J75DDT?tag=affilivault-21',
      cta_text: 'Buy on Amazon',
      badge: 'Trending',
      features: [
        'Apple M2 chip with 8-core CPU and 10-core GPU for breakthrough performance',
        '11-inch Liquid Retina display with P3 wide color and True Tone',
        'Landscape 12MP Ultra Wide front camera with Center Stage',
        'Support for Apple Pencil Pro and Apple Pencil (USB-C)',
        'Touch ID built into the top button for secure authentication'
      ],
      category_id: 'cat-tech',
      tag_ids: ['tag-tech', 'tag-productivity', 'tag-amazonfinds'],
      status: 'published',
      is_featured: true,
      is_trending: true,
      click_count: 590,
      rating: 4.9,
      rating_count: 1420,
      seo_title: 'Apple iPad Air M2 11-inch Review & Best Prices | AffiliVault',
      seo_description: 'Check out the new Apple iPad Air with M2 processor, stunning Liquid Retina screen, and fast shipping on Amazon.',
      seo_keywords: 'Apple iPad Air M2, 11 inch tablet, Apple pencil pro, best tablet deals',
      created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    },
    {
      id: 'prod-ninja-air-fryer-pro',
      title: 'Ninja AF101 4-in-1 Digital Air Fryer Pro (4-Quart Capacity, Dishwasher Safe)',
      slug: 'ninja-af101-digital-air-fryer-pro',
      short_description: 'Crisp with up to 75% less fat than traditional frying methods with 4-quart non-stick basket.',
      description: 'Now there’s a fast and easy way to cook your favorite meals and snacks. With the Ninja Air Fryer, you can enjoy crispy food with up to 75% less fat than traditional frying methods. The 4-quart capacity allows you to fit up to 2 lbs of french fries. Features a wide temperature range (105°F to 400°F) to gently remove moisture from foods or cook and crisp quickly with convection heat.',
      image_url: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=800&auto=format&fit=crop&q=80'
      ],
      price: 7499,
      old_price: 9999,
      discount: 25,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B07FDJMC9Q?tag=affilivault-21',
      cta_text: 'View on Amazon',
      badge: 'Best Seller',
      features: [
        '4-in-1 versatility: Air Fry, Air Roast, Reheat, and Dehydrate',
        '4-quart ceramic-coated nonstick basket and crisper plate',
        'Wide temperature range from 105°F to 400°F',
        'Easy-to-clean dishwasher-safe parts and compact countertop footprint',
        'Guilt-free frying with up to 75% less fat than deep frying'
      ],
      category_id: 'cat-home-kitchen',
      tag_ids: ['tag-home', 'tag-smartliving', 'tag-amazonfinds'],
      status: 'published',
      is_featured: false,
      is_trending: true,
      click_count: 245,
      rating: 4.7,
      rating_count: 51200,
      seo_title: 'Ninja 4-in-1 Air Fryer Pro Best Amazon Discount | AffiliVault',
      seo_description: 'Ninja AF101 4-Quart Air Fryer review, specs and lowest price on Amazon.',
      seo_keywords: 'Ninja air fryer, kitchen appliances, healthy cooking, low fat air fryer',
      created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 8 * 86400000).toISOString(),
    },
    {
      id: 'prod-keychron-q1-pro',
      title: 'Keychron Q1 Pro Wireless Custom Mechanical Keyboard (QMK/VIA Hot-Swappable)',
      slug: 'keychron-q1-pro-wireless-custom-mechanical-keyboard',
      short_description: 'Full aluminum CNC body with double-gasket design, Bluetooth 5.1 & Type-C wired connectivity.',
      description: 'The Keychron Q1 Pro is a groundbreaking full metal QMK/VIA wireless custom mechanical keyboard. Along with our signature premium double-gasket design, acoustic foam insulation, and PBT keycaps, the Q1 Pro is engineered for unprecedented tactile typing comfort and customization across Mac and Windows.',
      image_url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=800&auto=format&fit=crop&q=80'
      ],
      price: 16999,
      old_price: 18999,
      discount: 10,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B0BWNDS7Z1?tag=affilivault-21',
      cta_text: 'View on Amazon',
      badge: "Editor's Pick",
      features: [
        'Full CNC machined 6063 aluminum body with premium finish',
        'Double-gasket acoustic mount design for ultra-smooth typing sound',
        'Wireless Bluetooth 5.1 and wired Type-C connectivity for up to 3 devices',
        'Fully programmable with QMK and VIA web configurator',
        'Hot-swappable PCB compatible with 3-pin and 5-pin MX mechanical switches'
      ],
      category_id: 'cat-gaming',
      tag_ids: ['tag-gaming', 'tag-desksetup', 'tag-gadgets'],
      status: 'published',
      is_featured: true,
      is_trending: false,
      click_count: 280,
      rating: 4.8,
      rating_count: 940,
      seo_title: 'Keychron Q1 Pro Custom Mechanical Keyboard | AffiliVault',
      seo_description: 'Experience premium typing with Keychron Q1 Pro aluminum mechanical keyboard with hot-swap switches.',
      seo_keywords: 'Keychron Q1 Pro, mechanical keyboard, wireless custom keyboard, gaming keyboard',
      created_at: new Date(Date.now() - 7 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 7 * 86400000).toISOString(),
    },
    {
      id: 'prod-garmin-forerunner-265',
      title: 'Garmin Forerunner 265 GPS Running Smartwatch with Vibrant AMOLED Display',
      slug: 'garmin-forerunner-265-gps-running-smartwatch',
      short_description: 'Brilliant 1.3” AMOLED touchscreen display with advanced training metrics and recovery insights.',
      description: 'Plan your race strategy with the Garmin Forerunner 265 GPS running smartwatch. With a brilliant AMOLED touchscreen display, personalized daily suggested workouts, training readiness score, and multi-band GPS with SatIQ technology, you get superior positioning accuracy and battery life up to 13 days in smartwatch mode.',
      image_url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
        'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=800&auto=format&fit=crop&q=80'
      ],
      price: 43990,
      old_price: 49990,
      discount: 12,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B0BSLCK2C7?tag=affilivault-21',
      cta_text: 'Buy on Amazon',
      badge: 'Trending',
      features: [
        'Brilliant 1.3” colorful AMOLED touchscreen with traditional button controls',
        'Training readiness score based on sleep quality, recovery, and HRV status',
        'Multi-band GPS with SatIQ technology for pinpoint navigation accuracy',
        'Up to 13 days of battery life in smartwatch mode and 20 hours in GPS mode',
        'Built-in wrist-based running dynamics and power measurements'
      ],
      category_id: 'cat-fitness',
      tag_ids: ['tag-fitnessgoals', 'tag-gadgets', 'tag-tech'],
      status: 'published',
      is_featured: false,
      is_trending: true,
      click_count: 195,
      rating: 4.8,
      rating_count: 1820,
      seo_title: 'Garmin Forerunner 265 Running Smartwatch Deals | AffiliVault',
      seo_description: 'Garmin Forerunner 265 AMOLED GPS fitness smartwatch specs, features and Amazon affiliate purchase link.',
      seo_keywords: 'Garmin Forerunner 265, running watch, AMOLED GPS smartwatch, fitness tracker',
      created_at: new Date(Date.now() - 6 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 6 * 86400000).toISOString(),
    },
    {
      id: 'prod-anker-737-powerbank',
      title: 'Anker 737 Power Bank (PowerCore 24K, 140W Fast Charging with Smart Digital Display)',
      slug: 'anker-737-power-bank-24000mah-140w',
      short_description: 'Equipped with Power Delivery 3.1 and bi-directional 140W charging technology to quickly recharge laptops and phones.',
      description: 'Ultra-Powerful Two-Way Charging: Equipped with the latest Power Delivery 3.1 and bi-directional technology to quickly recharge the portable charger or get a 140W ultra-powerful charge. High Capacity: Featuring a 24,000mAh battery capacity, juice up an iPhone 13 almost 5 times or a 2021 iPad Pro 12.9" 1.3 times. Smart Digital Display: Easy-to-read smart screen shows the output and input wattage and estimated recharge time.',
      image_url: 'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?w=800&auto=format&fit=crop&q=80'
      ],
      price: 11999,
      old_price: 14999,
      discount: 20,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B09VPHVT2Z?tag=affilivault-21',
      cta_text: 'View on Amazon',
      badge: 'Hot Deal',
      features: [
        '140W ultra-fast two-way charging with Power Delivery 3.1',
        '24,000mAh colossal battery capacity to charge MacBook, phones, and drones',
        'Smart digital color display showing real-time watts, battery health & time',
        'ActiveShield 2.0 temperature protection monitoring thermals 3M times a day',
        'Simultaneous 3-device charging (2 USB-C and 1 USB-A port)'
      ],
      category_id: 'cat-tech',
      tag_ids: ['tag-tech', 'tag-gadgets', 'tag-amazonfinds'],
      status: 'published',
      is_featured: true,
      is_trending: true,
      click_count: 360,
      rating: 4.7,
      rating_count: 12400,
      seo_title: 'Anker 737 24K Power Bank 140W Review & Price | AffiliVault',
      seo_description: 'Anker 737 PowerCore 24K power bank review and Amazon affiliate deal.',
      seo_keywords: 'Anker 737, 140W power bank, USB-C laptop portable charger, fast charging',
      created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    },
    {
      id: 'prod-kindle-paperwhite-16gb',
      title: 'Kindle Paperwhite (16 GB) – 6.8" Glare-Free Display with Adjustable Warm Light',
      slug: 'kindle-paperwhite-16gb-adjustable-warm-light',
      short_description: 'Now with a 6.8” display and thinner borders, adjustable warm light, up to 10 weeks of battery life, and 20% faster page turns.',
      description: 'Lose yourself in your book wherever you go. Kindle Paperwhite is thin, lightweight, and travels easily so you can enjoy your favorite books at any time. With our signature 300 ppi glare-free Paperwhite display, it now reads like real paper in any light. Waterproof (IPX8) so you’re free to read at the beach or in the bath.',
      image_url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=800&auto=format&fit=crop&q=80'
      ],
      price: 14999,
      old_price: 16999,
      discount: 11,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B08N3TCP2F?tag=affilivault-21',
      cta_text: 'Buy on Amazon',
      badge: 'Best Seller',
      features: [
        '6.8” flush-front 300 ppi glare-free display reads like real paper',
        'Adjustable warm light to shift screen shade from white to amber',
        'IPX8 waterproof rating built to withstand accidental immersion',
        'Up to 10 weeks of battery life on a single USB-C charge',
        '16 GB storage to hold thousands of books, magazines, and audiobooks'
      ],
      category_id: 'cat-tech',
      tag_ids: ['tag-amazonfinds', 'tag-productivity', 'tag-tech'],
      status: 'published',
      is_featured: false,
      is_trending: false,
      click_count: 210,
      rating: 4.7,
      rating_count: 28400,
      seo_title: 'Kindle Paperwhite 16GB Best Amazon Price | AffiliVault',
      seo_description: 'Kindle Paperwhite 16GB e-reader with warm light and waterproof design on Amazon.',
      seo_keywords: 'Kindle Paperwhite, Amazon Kindle, ebook reader, warm light kindle',
      created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 4 * 86400000).toISOString(),
    },
    {
      id: 'prod-dji-osmo-pocket-3',
      title: 'DJI Osmo Pocket 3 Gimbal Camera (1-Inch CMOS Sensor, 4K/120fps, 2-Inch Rotatable Touchscreen)',
      slug: 'dji-osmo-pocket-3-gimbal-camera',
      short_description: 'Capture stunning steady footage with a 1-inch CMOS sensor, 4K/120fps video, and 3-axis mechanical stabilization.',
      description: 'The all-new DJI Osmo Pocket 3 features a powerful 1-inch CMOS sensor that puts detail-rich imaging in the palm of your hand. With a 2-inch rotatable OLED touchscreen and full-pixel fast focusing, go horizontal or vertical for more precise awareness and control. 4K/120fps, three-axis mechanical stabilization, and a host of intelligent features make Pocket 3 ready for any moving moment.',
      image_url: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=800&auto=format&fit=crop&q=80'
      ],
      price: 53990,
      old_price: 57990,
      discount: 7,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B0CHM7XVDW?tag=affilivault-21',
      cta_text: 'View on Amazon',
      badge: 'New',
      features: [
        '1-Inch CMOS sensor captures clear highlight-shadow details in 4K/120fps',
        '2-Inch rotatable OLED touch screen with effortless vertical & horizontal shooting',
        '3-Axis mechanical gimbal stabilization ensures buttery-smooth footage',
        'ActiveTrack 6.0 maintains subject in center frame automatically',
        'Fast charging to 80% in just 16 minutes with dual wireless mic support'
      ],
      category_id: 'cat-electronics',
      tag_ids: ['tag-gadgets', 'tag-tech', 'tag-amazonfinds'],
      status: 'published',
      is_featured: true,
      is_trending: true,
      click_count: 412,
      rating: 4.9,
      rating_count: 3100,
      seo_title: 'DJI Osmo Pocket 3 Creator Combo Amazon Deal | AffiliVault',
      seo_description: 'DJI Osmo Pocket 3 review, 4K video specs, 1-inch sensor, and Amazon price check.',
      seo_keywords: 'DJI Osmo Pocket 3, 4K vlogging camera, gimbal camera, creator gear',
      created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 3 * 86400000).toISOString(),
    },
    {
      id: 'prod-dyson-supersonic-dryer',
      title: 'Dyson Supersonic Hair Dryer (Intelligent Heat Control, 5 Styling Attachments)',
      slug: 'dyson-supersonic-hair-dryer-intelligent-heat-control',
      short_description: 'Engineered for different hair types with fast drying and no extreme heat to protect natural shine.',
      description: 'The Dyson Supersonic hair dryer is engineered to protect hair from extreme heat damage, with fast drying and controlled styling to help increase smoothness by 75%, increase shine by up to 132% and decrease frizz and flyaways by up to 61%. Powered by the Dyson digital motor V9 and intelligent heat control.',
      image_url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80',
      gallery: [
        'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=800&auto=format&fit=crop&q=80'
      ],
      price: 34900,
      old_price: 39900,
      discount: 12,
      currency: '₹',
      affiliate_url: 'https://www.amazon.in/dp/B09V7N86Z2?tag=affilivault-21',
      cta_text: 'Buy on Amazon',
      badge: 'Best Seller',
      features: [
        'Fast drying with powerful Dyson digital motor V9 and Air Multiplier technology',
        'Intelligent heat control measures air temperature over 40 times a second',
        '5 Magnetic styling attachments including Flyaway tool, Diffuser & Styling Concentrator',
        'Acoustically tuned motor for quiet styling with minimal vibration',
        'Lightweight balanced ergonomic design with motor in the handle'
      ],
      category_id: 'cat-beauty',
      tag_ids: ['tag-amazonfinds', 'tag-smartliving'],
      status: 'published',
      is_featured: false,
      is_trending: false,
      click_count: 188,
      rating: 4.8,
      rating_count: 6700,
      seo_title: 'Dyson Supersonic Hair Dryer Deals on Amazon | AffiliVault',
      seo_description: 'Dyson Supersonic hair dryer specs, attachments, and genuine Amazon deal.',
      seo_keywords: 'Dyson Supersonic, hair dryer, luxury beauty gadgets, styling tools',
      created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
      updated_at: now,
      published_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    }
  ];

  const media: MediaItem[] = [
    {
      id: 'med-1',
      name: 'sony-headphones.jpg',
      url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      size: '184 KB',
      type: 'image/jpeg',
      created_at: now,
    },
    {
      id: 'med-2',
      name: 'logitech-mouse.jpg',
      url: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=800&auto=format&fit=crop&q=80',
      size: '142 KB',
      type: 'image/jpeg',
      created_at: now,
    },
    {
      id: 'med-3',
      name: 'ipad-air.jpg',
      url: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=800&auto=format&fit=crop&q=80',
      size: '210 KB',
      type: 'image/jpeg',
      created_at: now,
    },
    {
      id: 'med-4',
      name: 'mechanical-keyboard.jpg',
      url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800&auto=format&fit=crop&q=80',
      size: '260 KB',
      type: 'image/jpeg',
      created_at: now,
    },
    {
      id: 'med-5',
      name: 'air-fryer.jpg',
      url: 'https://images.unsplash.com/photo-1584992236310-6edddc08acff?w=800&auto=format&fit=crop&q=80',
      size: '175 KB',
      type: 'image/jpeg',
      created_at: now,
    },
    {
      id: 'med-6',
      name: 'smartwatch.jpg',
      url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
      size: '190 KB',
      type: 'image/jpeg',
      created_at: now,
    }
  ];

  const search_history: SearchHistoryItem[] = [
    { id: 'sh-1', query: 'noise canceling headphones', count: 84, last_searched_at: now, results_count: 3 },
    { id: 'sh-2', query: 'mechanical keyboard', count: 62, last_searched_at: now, results_count: 2 },
    { id: 'sh-3', query: 'air fryer', count: 53, last_searched_at: now, results_count: 1 },
    { id: 'sh-4', query: 'ipad air m2', count: 47, last_searched_at: now, results_count: 1 },
    { id: 'sh-5', query: 'wireless mouse', count: 39, last_searched_at: now, results_count: 2 },
    { id: 'sh-6', query: 'power bank 140w', count: 28, last_searched_at: now, results_count: 1 },
  ];

  const click_tracking: ClickLog[] = [
    { id: 'clk-1', product_id: 'prod-sony-wh1000xm5', product_title: 'Sony WH-1000XM5 Wireless Headphones', timestamp: new Date(Date.now() - 3600000 * 2).toISOString(), referrer: 'https://google.com', user_agent: 'Mozilla/5.0 Chrome/120.0' },
    { id: 'clk-2', product_id: 'prod-apple-ipad-air-m2', product_title: 'Apple iPad Air 11-inch (M2)', timestamp: new Date(Date.now() - 3600000 * 4).toISOString(), referrer: 'direct', user_agent: 'Mozilla/5.0 Safari/605.1' },
    { id: 'clk-3', product_id: 'prod-logitech-mx-master-3s', product_title: 'Logitech MX Master 3S', timestamp: new Date(Date.now() - 3600000 * 6).toISOString(), referrer: 'https://twitter.com', user_agent: 'Mozilla/5.0 Mobile' },
    { id: 'clk-4', product_id: 'prod-dji-osmo-pocket-3', product_title: 'DJI Osmo Pocket 3 Gimbal Camera', timestamp: new Date(Date.now() - 3600000 * 8).toISOString(), referrer: 'https://youtube.com', user_agent: 'Mozilla/5.0' },
    { id: 'clk-5', product_id: 'prod-anker-737-powerbank', product_title: 'Anker 737 Power Bank 140W', timestamp: new Date(Date.now() - 3600000 * 12).toISOString(), referrer: 'direct', user_agent: 'Mozilla/5.0' },
  ];

  const settings: SiteSettings = {
    site_name: 'AffiliVault',
    site_tagline: 'Curated Amazon Finds, Verified Deals & Smart Tech Recommendations',
    site_description: 'AffiliVault is your premier destination for discovering top-rated tech gadgets, smart home appliances, ergonomic gear, and verified Amazon deals tested for quality and value.',
    logo_url: '',
    favicon_url: '',
    public_url: process.env.APP_URL || 'https://affilivault.example.com',
    admin_email: 'admin@affilivault.com',
    footer_copyright: '© 2026 AffiliVault. All rights reserved.',
    currency_symbol: '₹',
    amazon_associate_id: 'affilivault-21',
    default_cta_text: 'View on Amazon',
    affiliate_disclosure: 'AffiliVault is a participant in the Amazon Services LLC Associates Program and Amazon EU Associates Programme, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com and Amazon.in. As an Amazon Associate, we earn from qualifying purchases at zero additional cost to you.',
    announcement_text: '🔥 Prime Deal Days: Up to 40% OFF on Top Tech & Smart Home Devices!',
    announcement_link: '/products',
    show_announcement: true,
    default_seo_title: 'AffiliVault | Best Amazon Finds, Deals & Product Recommendations',
    default_seo_description: 'Discover trending Amazon products, expert reviews, and daily discounts on electronics, gadgets, home and gaming gear.',
    social_links: {
      twitter: 'https://twitter.com',
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      youtube: 'https://youtube.com',
      telegram: 'https://t.me',
    }
  };

  const admin_users: AdminUser[] = [
    {
      id: 'admin-owner',
      email: 'ainews833@gmail.com',
      password_hash: hashPassword('admin123'),
      name: 'Store Owner (Admin)',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      role: 'admin',
      created_at: now,
    },
    {
      id: 'admin-1',
      email: 'admin@affilivault.com',
      password_hash: hashPassword('admin123'),
      name: 'Alex Rivera (Lead Editor)',
      avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
      role: 'admin',
      created_at: now,
    }
  ];

  const contact_messages: ContactMessage[] = [
    {
      id: 'msg-1',
      name: 'Sarah Jenkins',
      email: 'sarah.j@example.com',
      subject: 'Product Review Suggestion: Sony XM5',
      message: 'Hi team, loved your comprehensive breakdown of the XM5! Would love to see a comparison with the Bose QuietComfort Ultra next.',
      created_at: new Date(Date.now() - 86400000).toISOString(),
      status: 'read',
    }
  ];

  return {
    products,
    categories,
    tags,
    media,
    search_history,
    click_tracking,
    settings,
    admin_users,
    contact_messages,
  };
}

// Ensure database file exists
function initDb(): DatabaseSchema {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DB_FILE)) {
      const initial = getInitialData();
      fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2), 'utf-8');
      return initial;
    }
    const content = fs.readFileSync(DB_FILE, 'utf-8');
    const parsed = JSON.parse(content) as DatabaseSchema;
    
    // Ensure admin_users array exists and has primary users
    if (!parsed.admin_users || !Array.isArray(parsed.admin_users) || parsed.admin_users.length === 0) {
      parsed.admin_users = getInitialData().admin_users;
      fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), 'utf-8');
    } else {
      let needsSave = false;
      const ownerExists = parsed.admin_users.some(u => u.email.toLowerCase() === 'ainews833@gmail.com');
      if (!ownerExists) {
        parsed.admin_users.unshift({
          id: 'admin-owner',
          email: 'ainews833@gmail.com',
          password_hash: hashPassword('admin123'),
          name: 'Store Owner (Admin)',
          avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          role: 'admin',
          created_at: new Date().toISOString(),
        });
        needsSave = true;
      }
      const adminExists = parsed.admin_users.some(u => u.email.toLowerCase() === 'admin@affilivault.com');
      if (!adminExists) {
        parsed.admin_users.push({
          id: 'admin-1',
          email: 'admin@affilivault.com',
          password_hash: hashPassword('admin123'),
          name: 'Alex Rivera (Lead Editor)',
          avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
          role: 'admin',
          created_at: new Date().toISOString(),
        });
        needsSave = true;
      }
      if (needsSave) {
        fs.writeFileSync(DB_FILE, JSON.stringify(parsed, null, 2), 'utf-8');
      }
    }

    return parsed;
  } catch (err) {
    console.error('Error initializing database, using in-memory initial data:', err);
    return getInitialData();
  }
}

// In-memory cache for ultra-fast response times
let cachedDb: DatabaseSchema | null = null;

export function getDb(): DatabaseSchema {
  if (!cachedDb) {
    cachedDb = initDb();
  }
  return cachedDb;
}

export function saveDb(data: DatabaseSchema): void {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
    cachedDb = data;
  } catch (err) {
    console.error('Error saving database to file:', err);
    cachedDb = data;
  }
}

// ==========================================
// Product Operations
// ==========================================

export function getProducts(options?: {
  categorySlug?: string;
  tagSlug?: string;
  search?: string;
  status?: 'published' | 'draft' | 'all';
  isFeatured?: boolean;
  isTrending?: boolean;
  minPrice?: number;
  maxPrice?: number;
  badge?: string;
  sortBy?: 'newest' | 'oldest' | 'price_asc' | 'price_desc' | 'popular' | 'discount';
  page?: number;
  limit?: number;
}): { products: Product[]; total: number; page: number; totalPages: number } {
  const db = getDb();
  let list = [...db.products];

  // Filter status (default to published for public queries)
  const statusFilter = options?.status || 'published';
  if (statusFilter !== 'all') {
    list = list.filter((p) => p.status === statusFilter);
  }

  // Filter by category slug
  if (options?.categorySlug && options.categorySlug !== 'all') {
    const category = db.categories.find((c) => c.slug === options.categorySlug);
    if (category) {
      list = list.filter((p) => p.category_id === category.id);
    } else {
      list = [];
    }
  }

  // Filter by tag slug
  if (options?.tagSlug) {
    const tag = db.tags.find((t) => t.slug === options.tagSlug);
    if (tag) {
      list = list.filter((p) => p.tag_ids && p.tag_ids.includes(tag.id));
    } else {
      list = [];
    }
  }

  // Filter by search query
  if (options?.search && options.search.trim()) {
    const q = options.search.toLowerCase().trim();
    list = list.filter((p) => {
      const titleMatch = p.title.toLowerCase().includes(q);
      const descMatch = p.short_description.toLowerCase().includes(q) || p.description.toLowerCase().includes(q);
      const cat = db.categories.find((c) => c.id === p.category_id);
      const catMatch = cat ? cat.name.toLowerCase().includes(q) : false;
      const tagMatch = p.tag_ids.some((tid) => {
        const t = db.tags.find((item) => item.id === tid);
        return t ? t.name.toLowerCase().includes(q) : false;
      });
      return titleMatch || descMatch || catMatch || tagMatch;
    });
  }

  // Filter by featured
  if (options?.isFeatured !== undefined) {
    list = list.filter((p) => p.is_featured === options.isFeatured);
  }

  // Filter by trending
  if (options?.isTrending !== undefined) {
    list = list.filter((p) => p.is_trending === options.isTrending);
  }

  // Filter by badge
  if (options?.badge && options.badge !== 'all') {
    list = list.filter((p) => p.badge === options.badge);
  }

  // Filter by price range
  if (options?.minPrice !== undefined) {
    list = list.filter((p) => p.price >= options.minPrice!);
  }
  if (options?.maxPrice !== undefined) {
    list = list.filter((p) => p.price <= options.maxPrice!);
  }

  // Sort
  const sortBy = options?.sortBy || 'newest';
  if (sortBy === 'newest') {
    list.sort((a, b) => new Date(b.published_at || b.created_at).getTime() - new Date(a.published_at || a.created_at).getTime());
  } else if (sortBy === 'oldest') {
    list.sort((a, b) => new Date(a.published_at || a.created_at).getTime() - new Date(b.published_at || b.created_at).getTime());
  } else if (sortBy === 'price_asc') {
    list.sort((a, b) => a.price - b.price);
  } else if (sortBy === 'price_desc') {
    list.sort((a, b) => b.price - a.price);
  } else if (sortBy === 'popular') {
    list.sort((a, b) => (b.click_count || 0) - (a.click_count || 0));
  } else if (sortBy === 'discount') {
    list.sort((a, b) => (b.discount || 0) - (a.discount || 0));
  }

  const total = list.length;
  const page = options?.page || 1;
  const limit = options?.limit || 24;
  const totalPages = Math.ceil(total / limit) || 1;
  const startIndex = (page - 1) * limit;
  const paginated = list.slice(startIndex, startIndex + limit);

  return {
    products: paginated,
    total,
    page,
    totalPages,
  };
}

export function getProductBySlug(slug: string): Product | null {
  const db = getDb();
  return db.products.find((p) => p.slug === slug) || null;
}

export function getProductById(id: string): Product | null {
  const db = getDb();
  return db.products.find((p) => p.id === id) || null;
}

export function createProduct(productData: Partial<Product>): Product {
  const db = getDb();
  const now = new Date().toISOString();
  const id = `prod-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
  
  // Calculate discount if old_price is provided
  let discount = productData.discount;
  if (productData.price && productData.old_price && productData.old_price > productData.price) {
    discount = Math.round(((productData.old_price - productData.price) / productData.old_price) * 100);
  }

  const newProduct: Product = {
    id,
    title: productData.title || 'Untitled Product',
    slug: productData.slug || `product-${Date.now()}`,
    short_description: productData.short_description || '',
    description: productData.description || '',
    image_url: productData.image_url || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80',
    gallery: productData.gallery || [],
    price: Number(productData.price) || 0,
    old_price: productData.old_price ? Number(productData.old_price) : undefined,
    discount,
    currency: productData.currency || db.settings.currency_symbol || '₹',
    affiliate_url: productData.affiliate_url || 'https://amazon.com',
    cta_text: productData.cta_text || db.settings.default_cta_text || 'View on Amazon',
    badge: productData.badge || 'None',
    features: productData.features || [],
    category_id: productData.category_id || (db.categories[0]?.id ?? 'cat-tech'),
    tag_ids: productData.tag_ids || [],
    status: productData.status || 'published',
    is_featured: Boolean(productData.is_featured),
    is_trending: Boolean(productData.is_trending),
    click_count: 0,
    rating: productData.rating || 4.8,
    rating_count: productData.rating_count || 1,
    seo_title: productData.seo_title || productData.title || '',
    seo_description: productData.seo_description || productData.short_description || '',
    seo_keywords: productData.seo_keywords || '',
    created_at: now,
    updated_at: now,
    published_at: productData.status === 'published' ? (productData.published_at || now) : '',
  };

  db.products.unshift(newProduct);
  saveDb(db);
  return newProduct;
}

export function updateProduct(id: string, updates: Partial<Product>): Product | null {
  const db = getDb();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return null;

  const existing = db.products[index];
  const now = new Date().toISOString();

  let discount = updates.discount !== undefined ? updates.discount : existing.discount;
  const price = updates.price !== undefined ? Number(updates.price) : existing.price;
  const old_price = updates.old_price !== undefined ? Number(updates.old_price) : existing.old_price;

  if (price && old_price && old_price > price) {
    discount = Math.round(((old_price - price) / old_price) * 100);
  }

  const updated: Product = {
    ...existing,
    ...updates,
    price,
    old_price,
    discount,
    updated_at: now,
    published_at: updates.status === 'published' && !existing.published_at ? now : (updates.published_at || existing.published_at),
  };

  db.products[index] = updated;
  saveDb(db);
  return updated;
}

export function deleteProduct(id: string): boolean {
  const db = getDb();
  const index = db.products.findIndex((p) => p.id === id);
  if (index === -1) return false;
  db.products.splice(index, 1);
  saveDb(db);
  return true;
}

export function duplicateProduct(id: string): Product | null {
  const db = getDb();
  const existing = db.products.find((p) => p.id === id);
  if (!existing) return null;

  const duplicatedData: Partial<Product> = {
    ...existing,
    title: `${existing.title} (Copy)`,
    slug: `${existing.slug}-copy-${Math.random().toString(36).substring(2, 6)}`,
    status: 'draft',
    click_count: 0,
  };

  return createProduct(duplicatedData);
}

// ==========================================
// Category Operations
// ==========================================

export function getCategories(): Category[] {
  const db = getDb();
  return [...db.categories].sort((a, b) => a.display_order - b.display_order);
}

export function getCategoryBySlug(slug: string): Category | null {
  const db = getDb();
  return db.categories.find((c) => c.slug === slug) || null;
}

export function createCategory(cat: Partial<Category>): Category {
  const db = getDb();
  const newCat: Category = {
    id: `cat-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
    name: cat.name || 'New Category',
    slug: cat.slug || `category-${Date.now()}`,
    description: cat.description || '',
    icon: cat.icon || 'Folder',
    image_url: cat.image_url || '',
    is_active: cat.is_active !== undefined ? cat.is_active : true,
    display_order: cat.display_order || db.categories.length + 1,
  };
  db.categories.push(newCat);
  saveDb(db);
  return newCat;
}

export function updateCategory(id: string, updates: Partial<Category>): Category | null {
  const db = getDb();
  const index = db.categories.findIndex((c) => c.id === id);
  if (index === -1) return null;
  db.categories[index] = { ...db.categories[index], ...updates };
  saveDb(db);
  return db.categories[index];
}

export function deleteCategory(id: string): boolean {
  const db = getDb();
  const index = db.categories.findIndex((c) => c.id === id);
  if (index === -1) return false;
  db.categories.splice(index, 1);
  saveDb(db);
  return true;
}

// ==========================================
// Tag Operations
// ==========================================

export function getTags(): Tag[] {
  const db = getDb();
  return db.tags;
}

export function getTagBySlug(slug: string): Tag | null {
  const db = getDb();
  return db.tags.find((t) => t.slug === slug) || null;
}

export function createTag(tag: Partial<Tag>): Tag {
  const db = getDb();
  const newTag: Tag = {
    id: `tag-${Date.now()}-${Math.random().toString(36).substring(2, 5)}`,
    name: tag.name?.replace(/^#/, '') || 'tag',
    slug: tag.slug || tag.name?.toLowerCase().replace(/[^a-z0-9]/g, '-') || `tag-${Date.now()}`,
    color: tag.color || 'indigo',
  };
  db.tags.push(newTag);
  saveDb(db);
  return newTag;
}

export function updateTag(id: string, updates: Partial<Tag>): Tag | null {
  const db = getDb();
  const index = db.tags.findIndex((t) => t.id === id);
  if (index === -1) return null;
  db.tags[index] = { ...db.tags[index], ...updates };
  saveDb(db);
  return db.tags[index];
}

export function deleteTag(id: string): boolean {
  const db = getDb();
  const index = db.tags.findIndex((t) => t.id === id);
  if (index === -1) return false;
  db.tags.splice(index, 1);
  saveDb(db);
  return true;
}

// ==========================================
// Media Operations
// ==========================================

export function getMedia(): MediaItem[] {
  const db = getDb();
  return db.media;
}

export function addMedia(item: Partial<MediaItem>): MediaItem {
  const db = getDb();
  const newMedia: MediaItem = {
    id: `med-${Date.now()}`,
    name: item.name || 'image.jpg',
    url: item.url || '',
    size: item.size || '150 KB',
    type: item.type || 'image/jpeg',
    created_at: new Date().toISOString(),
  };
  db.media.unshift(newMedia);
  saveDb(db);
  return newMedia;
}

export function deleteMedia(id: string): boolean {
  const db = getDb();
  const index = db.media.findIndex((m) => m.id === id);
  if (index === -1) return false;
  db.media.splice(index, 1);
  saveDb(db);
  return true;
}

// ==========================================
// Search History Operations
// ==========================================

export function recordSearch(query: string, resultsCount: number): void {
  if (!query || !query.trim()) return;
  const q = query.trim();
  const db = getDb();
  const existing = db.search_history.find((sh) => sh.query.toLowerCase() === q.toLowerCase());
  const now = new Date().toISOString();

  if (existing) {
    existing.count += 1;
    existing.last_searched_at = now;
    existing.results_count = resultsCount;
  } else {
    db.search_history.unshift({
      id: `sh-${Date.now()}`,
      query: q,
      count: 1,
      last_searched_at: now,
      results_count: resultsCount,
    });
  }

  // Keep top 200 searches
  if (db.search_history.length > 200) {
    db.search_history = db.search_history.slice(0, 200);
  }
  saveDb(db);
}

export function getSearchHistory(): SearchHistoryItem[] {
  const db = getDb();
  return [...db.search_history].sort((a, b) => new Date(b.last_searched_at).getTime() - new Date(a.last_searched_at).getTime());
}

export function clearSearchHistory(): void {
  const db = getDb();
  db.search_history = [];
  saveDb(db);
}

// ==========================================
// Click Tracking Operations
// ==========================================

export function recordAffiliateClick(productId: string, referrer: string = '', userAgent: string = ''): Product | null {
  const db = getDb();
  const product = db.products.find((p) => p.id === productId);
  if (!product) return null;

  product.click_count = (product.click_count || 0) + 1;

  const log: ClickLog = {
    id: `clk-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    product_id: product.id,
    product_title: product.title,
    timestamp: new Date().toISOString(),
    referrer: referrer || 'direct',
    user_agent: userAgent,
  };

  db.click_tracking.unshift(log);
  // Keep last 1000 click records
  if (db.click_tracking.length > 1000) {
    db.click_tracking = db.click_tracking.slice(0, 1000);
  }

  saveDb(db);
  return product;
}

export function getClickLogs(): ClickLog[] {
  const db = getDb();
  return db.click_tracking;
}

// ==========================================
// Site Settings Operations
// ==========================================

export function getSettings(): SiteSettings {
  const db = getDb();
  return db.settings;
}

export function updateSettings(updates: Partial<SiteSettings>): SiteSettings {
  const db = getDb();
  db.settings = { ...db.settings, ...updates };
  saveDb(db);
  return db.settings;
}

// ==========================================
// Admin User Operations
// ==========================================

export function getAdminUserByEmail(email: string): AdminUser | null {
  const db = getDb();
  if (!email) return null;
  const normalized = email.trim().toLowerCase();

  // Match exact email or id
  const directMatch = db.admin_users.find(
    (u) => u.email.toLowerCase() === normalized || u.id.toLowerCase() === normalized
  );
  if (directMatch) return directMatch;

  // If user entered 'admin' or site admin_email
  if (normalized === 'admin' || normalized === (db.settings.admin_email || '').toLowerCase()) {
    return db.admin_users[0] || null;
  }

  // If user entered owner email 'ainews833@gmail.com'
  if (normalized === 'ainews833@gmail.com') {
    const owner = db.admin_users.find(u => u.email.toLowerCase() === 'ainews833@gmail.com');
    if (owner) return owner;
    // Create owner on the fly
    const newOwner: AdminUser = {
      id: 'admin-owner',
      email: 'ainews833@gmail.com',
      password_hash: hashPassword('admin123'),
      name: 'Store Owner (Admin)',
      avatar_url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
      role: 'admin',
      created_at: new Date().toISOString(),
    };
    db.admin_users.unshift(newOwner);
    saveDb(db);
    return newOwner;
  }

  return null;
}

export function updateAdminPassword(email: string, newPasswordHash: string): boolean {
  const db = getDb();
  const user = db.admin_users.find((u) => u.email.toLowerCase() === email.toLowerCase());
  if (!user) return false;
  user.password_hash = newPasswordHash;
  saveDb(db);
  return true;
}

// ==========================================
// Backup & Restore
// ==========================================

export function exportFullBackup(): DatabaseSchema {
  return getDb();
}

export function restoreFullBackup(data: Partial<DatabaseSchema>): boolean {
  try {
    if (!data.products || !Array.isArray(data.products)) return false;
    const current = getDb();
    const merged: DatabaseSchema = {
      products: data.products || current.products,
      categories: data.categories || current.categories,
      tags: data.tags || current.tags,
      media: data.media || current.media,
      search_history: data.search_history || current.search_history,
      click_tracking: data.click_tracking || current.click_tracking,
      settings: data.settings ? { ...current.settings, ...data.settings } : current.settings,
      admin_users: data.admin_users || current.admin_users,
      contact_messages: data.contact_messages || current.contact_messages,
    };
    saveDb(merged);
    return true;
  } catch {
    return false;
  }
}

export function resetToDemoData(): DatabaseSchema {
  const initial = getInitialData();
  saveDb(initial);
  return initial;
}

// ==========================================
// Contact Messages
// ==========================================

export function addContactMessage(msg: Partial<ContactMessage>): ContactMessage {
  const db = getDb();
  const newMsg: ContactMessage = {
    id: `msg-${Date.now()}`,
    name: msg.name || 'Anonymous',
    email: msg.email || '',
    subject: msg.subject || 'Inquiry',
    message: msg.message || '',
    created_at: new Date().toISOString(),
    status: 'unread',
  };
  db.contact_messages.unshift(newMsg);
  saveDb(db);
  return newMsg;
}

export function getContactMessages(): ContactMessage[] {
  const db = getDb();
  return db.contact_messages;
}

// ==========================================
// Admin Statistics Calculation
// ==========================================

export function getDashboardStats() {
  const db = getDb();
  const totalProducts = db.products.length;
  const publishedProducts = db.products.filter((p) => p.status === 'published').length;
  const draftProducts = db.products.filter((p) => p.status === 'draft').length;
  const categoriesCount = db.categories.length;
  const tagsCount = db.tags.length;
  const totalClicks = db.products.reduce((acc, p) => acc + (p.click_count || 0), 0);
  const totalSearches = db.search_history.reduce((acc, s) => acc + s.count, 0);
  const estimatedViews = totalClicks * 7 + 3420;

  // Clicks by Category
  const categoryClicks: { name: string; clicks: number; color: string }[] = db.categories.map((c, i) => {
    const productsInCat = db.products.filter((p) => p.category_id === c.id);
    const clicks = productsInCat.reduce((acc, p) => acc + (p.click_count || 0), 0);
    const colors = ['#6366f1', '#a855f7', '#3b82f6', '#10b981', '#f59e0b', '#ec4899', '#06b6d4', '#84cc16'];
    return {
      name: c.name,
      clicks,
      color: colors[i % colors.length],
    };
  });

  // Top Performing Products
  const topProducts = [...db.products]
    .sort((a, b) => (b.click_count || 0) - (a.click_count || 0))
    .slice(0, 5);

  // Recently Published
  const recentPublished = [...db.products]
    .filter((p) => p.status === 'published')
    .sort((a, b) => new Date(b.published_at || b.created_at).getTime() - new Date(a.published_at || a.created_at).getTime())
    .slice(0, 5);

  // Recently Edited
  const recentEdited = [...db.products]
    .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
    .slice(0, 5);

  // Recent Searches
  const recentSearches = [...db.search_history]
    .sort((a, b) => new Date(b.last_searched_at).getTime() - new Date(a.last_searched_at).getTime())
    .slice(0, 6);

  // Simulated 7-day trend for clicks
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const clickTrends = days.map((day, idx) => ({
    day,
    clicks: Math.floor(totalClicks * (0.08 + (idx * 0.03))) + (idx * 14) + 12,
    searches: Math.floor(totalSearches * (0.09 + (idx * 0.02))) + (idx * 8) + 9,
  }));

  return {
    totalProducts,
    publishedProducts,
    draftProducts,
    categoriesCount,
    tagsCount,
    totalClicks,
    totalSearches,
    estimatedViews,
    categoryClicks,
    topProducts,
    recentPublished,
    recentEdited,
    recentSearches,
    clickTrends,
  };
}
