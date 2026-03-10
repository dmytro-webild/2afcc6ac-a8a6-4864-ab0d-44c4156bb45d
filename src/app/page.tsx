"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import NavbarStyleApple from '@/components/navbar/NavbarStyleApple/NavbarStyleApple';
import HeroBillboardRotatedCarousel from '@/components/sections/hero/HeroBillboardRotatedCarousel';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TextAbout from '@/components/sections/about/TextAbout';
import FeatureCardTwelve from '@/components/sections/feature/FeatureCardTwelve';
import TestimonialCardSix from '@/components/sections/testimonial/TestimonialCardSix';
import PricingCardEight from '@/components/sections/pricing/PricingCardEight';
import ContactText from '@/components/sections/contact/ContactText';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import { MapPin, Flame, Heart, Utensils, Star, Tag as TagIcon, Wallet, Users } from 'lucide-react';

export default function LandingPage() {
  const navItems = [
    { name: "Menu", id: "products" },
    { name: "About", id: "about" },
    { name: "Testimonials", id: "testimonial" },
    { name: "Contact", id: "contact" },
    { name: "Order Now", id: "pricing" },
  ];

  return (
    <ThemeProvider
      defaultButtonVariant="hover-magnetic"
      defaultTextAnimation="reveal-blur"
      borderRadius="pill"
      contentWidth="mediumSmall"
      sizing="mediumSizeLargeTitles"
      background="floatingGradient"
      cardStyle="layered-gradient"
      primaryButtonStyle="double-inset"
      secondaryButtonStyle="glass"
      headingFontWeight="semibold"
    >
      <div id="nav" data-section="nav">
        <NavbarStyleApple brandName="Wallace Mulyosari" navItems={navItems} />
      </div>

      <div id="hero" data-section="hero">
        <HeroBillboardRotatedCarousel
          title="Authentic Fast Food. Real Taste."
          description="Experience the finest Indonesian fast food at Wallace Mulyosari. Fresh ingredients, quick service, and unforgettable flavors since day one. Located in Kalisari, Surabaya."
          tag="Rp 25-50K Per Person"
          tagIcon={MapPin}
          tagAnimation="slide-up"
          buttons={[
            { text: "Order Now", href: "#pricing" },
            { text: "View Location", href: "https://maps.google.com/?q=Wallace+Mulyosari+Surabaya" },
          ]}
          buttonAnimation="slide-up"
          background={{ variant: "plain" }}
          carouselItems={[
            { id: "1", imageSrc: "http://img.b2bpic.net/free-photo/meat-burger-tomato-onion-beans-walnuts-side-view_141793-2391.jpg", imageAlt: "Signature Burger" },
            { id: "2", imageSrc: "http://img.b2bpic.net/free-photo/grilled-chicken-served-lavash-woth-grilled-pepper-tomatoes_114579-1452.jpg", imageAlt: "Fried Chicken" },
            { id: "3", imageSrc: "http://img.b2bpic.net/free-photo/tomato-soup-with-crackers-grated-cheese-1_140725-2223.jpg", imageAlt: "Delicious Noodles" },
            { id: "4", imageSrc: "http://img.b2bpic.net/free-psd/delicious-teriyaki-chicken-rice-bowl-with-fresh-mango-cucumber_84443-64147.jpg", imageAlt: "Rice Bowl" },
            { id: "5", imageSrc: "http://img.b2bpic.net/free-photo/tasty-sandwiches-with-green-salad-tomatoes-french-fries-inside-brown-plate-light-desk_140725-30121.jpg", imageAlt: "Fresh Sandwich" },
            { id: "6", imageSrc: "http://img.b2bpic.net/free-photo/table-full-food-flat-lay_23-2148941564.jpg", imageAlt: "Combo Meal" },
          ]}
          autoPlay={true}
          autoPlayInterval={4000}
        />
      </div>

      <div id="products" data-section="products">
        <ProductCardFour
          products={[
            {
              id: "1",              name: "Crispy Fried Chicken",              price: "Rp 35,000",              variant: "2 Pieces + Rice",              imageSrc: "http://img.b2bpic.net/free-photo/crispy-fried-chicken-tenders_123827-36386.jpg",              imageAlt: "Crispy Fried Chicken with Rice"},
            {
              id: "2",              name: "Signature Burger",              price: "Rp 40,000",              variant: "Beef + Fries",              imageSrc: "http://img.b2bpic.net/free-photo/burger-served-with-french-fries-sauces-plate-rustic-table_114579-1463.jpg",              imageAlt: "Signature Burger with Fries"},
            {
              id: "3",              name: "Spicy Noodles",              price: "Rp 30,000",              variant: "With Egg + Vegetable",              imageSrc: "http://img.b2bpic.net/free-photo/miso-soup-with-mushrooms-table_140725-5328.jpg",              imageAlt: "Spicy Noodles"},
          ]}
          title="Our Featured Menu"
          description="Choose from our selection of mouth-watering dishes prepared fresh daily with the finest ingredients"
          tag="Popular Items"
          tagIcon={Flame}
          tagAnimation="slide-up"
          buttons={[{ text: "View Full Menu", href: "#pricing" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
        />
      </div>

      <div id="about" data-section="about">
        <TextAbout
          tag="About Us"
          tagIcon={Heart}
          title="Wallace Mulyosari: Where Quality Meets Convenience. Serving the Kalisari community with delicious fast food, exceptional service, and fair prices since we opened our doors."
          useInvertedBackground={true}
          buttons={[
            { text: "Call Us", href: "tel:+628121777611" },
            { text: "Get Directions", href: "https://maps.google.com/?q=Wallace+Mulyosari+Surabaya" },
          ]}
        />
      </div>

      <div id="features" data-section="features">
        <FeatureCardTwelve
          features={[
            {
              id: "dine-in",              label: "Dine-In",              title: "Comfortable dining experience",              items: ["Spacious seating area", "Quick service", "Family-friendly"],
            },
            {
              id: "takeaway",              label: "Takeaway",              title: "Fast and convenient",              items: ["Ready in minutes", "Quality packaging", "Easy ordering"],
            },
          ]}
          title="How We Serve You"
          description="Multiple convenient ways to enjoy Wallace Mulyosari"
          tag="Service Options"
          tagIcon={Utensils}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="testimonial" data-section="testimonial">
        <TestimonialCardSix
          testimonials={[
            {
              id: "1",              name: "Budi Santoso",              handle: "Regular Customer",              testimonial: "Best fast food in the area! The chicken is always crispy and the service is super quick. Highly recommended!",              imageSrc: "http://img.b2bpic.net/free-photo/beaty-style-fashion-age-concept-waist-up-shot-beautiful-gray-haired-50-year-old-female-posing-indoors-standing-white-brick-wall-adjusting-her-stylish-outfit-going-have-meeting_344912-1847.jpg",              imageAlt: "Budi Santoso"},
            {
              id: "2",              name: "Siti Nurhaliza",              handle: "Office Worker",              testimonial: "Perfect lunch spot near my office. Great value for money and the food tastes homemade. Love it!",              imageSrc: "http://img.b2bpic.net/free-photo/worldface-malaysian-woman-white-background_53876-137674.jpg",              imageAlt: "Siti Nurhaliza"},
            {
              id: "3",              name: "Ahmad Wijaya",              handle: "Family Visit",              testimonial: "Took my family here and everyone loved their meal. Fresh ingredients and generous portions!",              imageSrc: "http://img.b2bpic.net/free-photo/man-smiling-thoughtfully_1187-1048.jpg",              imageAlt: "Ahmad Wijaya"},
            {
              id: "4",              name: "Rina Kusuma",              handle: "Frequent Visitor",              testimonial: "The noodles here are out of this world! Been coming here weekly for months now.",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-pretty-smiling-woman-posing-white-background_231208-1813.jpg",              imageAlt: "Rina Kusuma"},
            {
              id: "5",              name: "Yusuf Rahman",              handle: "Student",              testimonial: "Affordable and delicious. Exactly what students like me need. Amazing prices!",              imageSrc: "http://img.b2bpic.net/free-photo/smiling-young-pretty-student-girl-wearing-glasses-back-bag-holding-straps-back-bag-isolated-white-wall_141793-97673.jpg",              imageAlt: "Yusuf Rahman"},
            {
              id: "6",              name: "Dewi Lestari",              handle: "Community Member",              testimonial: "Supporting local businesses has never tasted so good. Wallace is a gem in Kalisari!",              imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-woman-greenhouse_23-2148509894.jpg",              imageAlt: "Dewi Lestari"},
          ]}
          title="What Our Customers Say"
          description="Read testimonials from satisfied customers in our community"
          tag="Reviews"
          tagIcon={Star}
          tagAnimation="slide-up"
          buttons={[{ text: "Rate Us", href: "https://maps.google.com/maps/place/Wallace+Mulyosari/@-7.2436,112.7678" }]}
          buttonAnimation="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          animationType="slide-up"
          speed={40}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardEight
          plans={[
            {
              id: "budget",              badge: "Budget Friendly",              badgeIcon: Wallet,
              price: "Rp 15-25K",              subtitle: "Light bites and snacks",              buttons: [{ text: "Order Now", href: "tel:+628121777611" }],
              features: ["Nasi Goreng", "Mie Rebus", "Egg Roll", "Iced Tea", "Quick Service"],
            },
            {
              id: "popular",              badge: "Most Popular",              badgeIcon: Star,
              price: "Rp 25-35K",              subtitle: "Complete meals with sides",              buttons: [{ text: "Order Now", href: "tel:+628121777611" }],
              features: ["Fried Chicken + Rice", "Burger + Fries", "Noodle Bowl", "Complementary Drink", "Takeaway Ready"],
            },
            {
              id: "premium",              badge: "Family Pack",              badgeIcon: Users,
              price: "Rp 40-50K",              subtitle: "Combo meals for sharing",              buttons: [{ text: "Order Now", href: "tel:+628121777611" }],
              features: ["Multiple Proteins", "Large Portion Rice", "Side Dishes", "Multiple Drinks", "Perfect for Groups"],
            },
          ]}
          title="Menu & Pricing"
          description="Quality meals at prices that fit your budget"
          tag="Affordable Quality"
          tagIcon={TagIcon}
          tagAnimation="slide-up"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactText
          text="Ready to satisfy your cravings? Call us now at 0812-1777-6115 or visit us at Jl. Raya Mulyosari No.230, Kalisari, Surabaya. We're open from 10 AM daily!"
          animationType="entrance-slide"
          background={{ variant: "plain" }}
          useInvertedBackground={true}
          buttons={[
            { text: "Call Now", href: "tel:+628121777611" },
            { text: "Get Directions", href: "https://maps.google.com/?q=Utara+Indomaret+Plus+Mulyosari+Kalisari+Surabaya" },
          ]}
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBaseCard
          logoText="Wallace Mulyosari"
          columns={[
            {
              title: "Quick Links",              items: [
                { label: "Home", href: "/" },
                { label: "Menu", href: "#products" },
                { label: "About", href: "#about" },
              ],
            },
            {
              title: "Contact",              items: [
                { label: "Call: 0812-1777-6115", href: "tel:+628121777611" },
                { label: "Location", href: "https://maps.google.com/?q=Utara+Indomaret+Plus+Mulyosari" },
                { label: "Hours: 10 AM - 9 PM", href: "#" },
              ],
            },
            {
              title: "Services",              items: [
                { label: "Dine-In", href: "#features" },
                { label: "Takeaway", href: "#features" },
                { label: "Community Reviews", href: "#testimonial" },
              ],
            },
          ]}
          copyrightText="© 2025 Wallace Mulyosari. All rights reserved. Authentic Indonesian fast food."
        />
      </div>
    </ThemeProvider>
  );
}
