"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactText from '@/components/sections/contact/ContactText';
import FaqBase from '@/components/sections/faq/FaqBase';
import FooterSimple from '@/components/sections/footer/FooterSimple';
import HeroOverlayTestimonial from '@/components/sections/hero/HeroOverlayTestimonial';
import MediaAbout from '@/components/sections/about/MediaAbout';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarStyleFullscreen from '@/components/navbar/NavbarStyleFullscreen/NavbarStyleFullscreen';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Award, Leaf, Users } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="hover-bubble"
        defaultTextAnimation="background-highlight"
        borderRadius="pill"
        contentWidth="mediumLarge"
        sizing="largeSmallSizeMediumTitles"
        background="noise"
        cardStyle="gradient-radial"
        primaryButtonStyle="shadow"
        secondaryButtonStyle="solid"
        headingFontWeight="light"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarStyleFullscreen
      navItems={[
        {
          name: "Home",
          id: "hero",
        },
        {
          name: "About",
          id: "about",
        },
        {
          name: "Shop",
          id: "products",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="Earthy Garb"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroOverlayTestimonial
      title="Timeless Garments for a Warm Life"
      description="Discover ethically crafted pieces that bring comfort and elegance to your daily routine."
      testimonials={[
        {
          name: "Anna P.",
          handle: "@annap",
          testimonial: "The fabric quality is unmatched.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-gesturing-thumb-up-near-clothes-rack_23-2147771890.jpg",
        },
        {
          name: "Marcus L.",
          handle: "@mlux",
          testimonial: "Simply beautiful, everyday wear.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/young-woman-knitted-stockings-uses-phone-cozy-bed-autumn-leaves_169016-14028.jpg",
        },
        {
          name: "Elena S.",
          handle: "@elenas",
          testimonial: "So soft and perfectly cut.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/positive-carefree-teenage-girl-with-bun-hairstyle-looks-happily-away-wears-stylish-green-costume-white-boots-blue-eyeliner-feels-good-poses-against-grey-concrete-wall-urban-lifestyle-concept_273609-57790.jpg",
        },
        {
          name: "David W.",
          handle: "@davidw",
          testimonial: "My new favorite staple brand.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/woman-taking-photos-ceramic-kitchenware_23-2149060842.jpg",
        },
        {
          name: "Sarah J.",
          handle: "@sarahj",
          testimonial: "Excellent service and design.",
          rating: 5,
          imageSrc: "http://img.b2bpic.net/free-photo/mother-daughter-holding-hands-while-beach-together_23-2148992221.jpg",
        },
      ]}
      buttons={[
        {
          text: "Explore Collection",
          href: "#products",
        },
      ]}
      imageSrc="http://img.b2bpic.net/free-photo/three-students-winter-outfit-street_1303-19923.jpg"
      imageAlt="Warm atmosphere apparel collection"
      avatars={[
        {
          src: "http://img.b2bpic.net/free-photo/young-woman-with-bun-dressed-beige-sweater-dark-denim-pants-posing-cafe_197531-16922.jpg",
          alt: "Young woman with bun and dressed in beige sweater and dark denim pants posing in cafe",
        },
        {
          src: "http://img.b2bpic.net/free-photo/three-students-winter-outfit-street_1303-19922.jpg",
          alt: "Three students in winter outfit at the street",
        },
        {
          src: "http://img.b2bpic.net/free-photo/attractive-young-female-with-black-hat-sitting-cafe-glass-wall_181624-21926.jpg",
          alt: "Attractive young female with a black hat sitting in a cafe next to a glass wall",
        },
        {
          src: "http://img.b2bpic.net/free-photo/crop-woman-speaking-smartphone-near-tree_23-2147883254.jpg",
          alt: "Crop woman speaking on smartphone near tree",
        },
        {
          src: "http://img.b2bpic.net/free-photo/young-business-owners-preparing-their-store_23-2149300887.jpg",
          alt: "Young business owners preparing their store",
        },
      ]}
      avatarText="Join 5,000+ satisfied customers"
    />
  </div>

  <div id="about" data-section="about">
      <MediaAbout
      useInvertedBackground={false}
      title="Crafted with Intent"
      description="We believe in slow fashion that prioritizes warmth, texture, and lasting quality. Every piece tells a story of care and dedication."
      imageSrc="http://img.b2bpic.net/free-photo/great-custom-made-shoes-trendy-people-from-experienced-shoe-master_613910-17393.jpg"
      imageAlt="Designer at work in studio"
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="three-columns-all-equal-width"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Linen Basic Shirt",
          price: "$89",
          variant: "Oatmeal",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-wool-texture-details_23-2149620396.jpg",
        },
        {
          id: "p2",
          name: "Heavy Wool Sweater",
          price: "$149",
          variant: "Rust",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-young-woman-sitting-against-wall-wearing-white-sweater-jeans-knitted-hat-scarf_285396-9224.jpg",
        },
        {
          id: "p3",
          name: "Leather Tote",
          price: "$120",
          variant: "Tan",
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-autumn-traveling-arrangement_23-2148634178.jpg",
        },
        {
          id: "p4",
          name: "Wide Leg Trousers",
          price: "$110",
          variant: "Sand",
          imageSrc: "http://img.b2bpic.net/free-photo/young-man-portrait-with-flowers_23-2148830417.jpg",
        },
        {
          id: "p5",
          name: "Silk Blend Scarf",
          price: "$65",
          variant: "Earth",
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-walking-beach_23-2150100091.jpg",
        },
        {
          id: "p6",
          name: "Organic Cotton Hoodie",
          price: "$95",
          variant: "Clay",
          imageSrc: "http://img.b2bpic.net/free-photo/woman-nature-with-clothesline_23-2148170341.jpg",
        },
      ]}
      title="Curated Essentials"
      description="A collection of pieces designed for comfort and elegance."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="default"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Great quality",
          quote: "The texture is just incredible.",
          name: "Anna P.",
          role: "Creative",
          imageSrc: "http://img.b2bpic.net/free-photo/gentle-stylish-couple-are-having-walk-autumn-park_1157-14278.jpg",
        },
        {
          id: "t2",
          title: "Perfect fit",
          quote: "Exactly as described, lovely cut.",
          name: "Marcus L.",
          role: "Design",
          imageSrc: "http://img.b2bpic.net/free-photo/crop-woman-with-drink-near-snacks-books_23-2147888742.jpg",
        },
        {
          id: "t3",
          title: "Warm & soft",
          quote: "Best purchase I've made this year.",
          name: "Elena S.",
          role: "Photographer",
          imageSrc: "http://img.b2bpic.net/free-photo/caucasian-attractive-woman-smiling-camera_197531-33861.jpg",
        },
        {
          id: "t4",
          title: "Minimalist beauty",
          quote: "So simple, yet so sophisticated.",
          name: "David W.",
          role: "Architect",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-clothes-shop-customer-taking-hanger-with-dress-from-rack-trying-woman-choosing-clothes-fashion-store-consumerism-retail-concept_74855-11761.jpg",
        },
        {
          id: "t5",
          title: "Highly recommended",
          quote: "I'll be back for more soon.",
          name: "Sarah J.",
          role: "Writer",
          imageSrc: "http://img.b2bpic.net/free-photo/happy-beautiful-short-haired-woman-linen-stylish-dress-drinks-coffee-looks-away_197531-24110.jpg",
        },
      ]}
      title="Loved by You"
      description="Hear what our community says about their new favorite pieces."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="default"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      metrics={[
        {
          id: "m1",
          value: "100%",
          title: "Natural Materials",
          description: "No synthetics, ever.",
          icon: Leaf,
        },
        {
          id: "m2",
          value: "5k+",
          title: "Happy Customers",
          description: "Loved our warm aesthetic.",
          icon: Users,
        },
        {
          id: "m3",
          value: "12",
          title: "Small Batches",
          description: "Carefully produced collections.",
          icon: Award,
        },
      ]}
      title="Our Impact"
      description="Committed to sustainable practices."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqBase
      textboxLayout="default"
      useInvertedBackground={false}
      faqs={[
        {
          id: "f1",
          title: "Material origin?",
          content: "Our wool is sourced from small farms in Europe.",
        },
        {
          id: "f2",
          title: "Care instructions?",
          content: "Cold hand wash is recommended for longevity.",
        },
        {
          id: "f3",
          title: "Return policy?",
          content: "Returns are accepted within 30 days of purchase.",
        },
      ]}
      title="Questions?"
      description="Here's everything you need to know about our clothing."
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactText
      useInvertedBackground={false}
      background={{
        variant: "plain",
      }}
      text="Join our community and get access to early collection releases."
      buttons={[
        {
          text: "Contact Us",
          href: "mailto:hello@earthygarb.com",
        },
      ]}
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterSimple
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "New Arrivals",
              href: "#",
            },
            {
              label: "Basics",
              href: "#",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Help Center",
              href: "#",
            },
            {
              label: "Shipping",
              href: "#",
            },
          ],
        },
      ]}
      bottomLeftText="© 2024 Earthy Garb"
      bottomRightText="All Rights Reserved"
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
