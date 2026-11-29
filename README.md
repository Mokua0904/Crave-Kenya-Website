# Crave Kenya - Kilimani Website

A modern, high-performance digital storefront for Crave Kenya, located in Zarafa Towers, Kilimani, Nairobi. 

This project serves as a Direct-to-Consumer (DTC) platform designed to address specific operational and financial challenges facing local restaurants in the Kenyan market.

## Business Objective

Third-party delivery aggregators often charge restaurants substantial commissions (up to 30%) on every order, which severely impacts profit margins. Additionally, these platforms retain ownership of customer data, preventing restaurants from building direct marketing relationships with their patrons.

This website provides a solution by facilitating direct ordering and communication, thereby maximizing revenue retention and enabling direct customer engagement.

## Core Features

- **Direct WhatsApp Cart and Checkout:** Customers can add multiple items to a shopping cart and complete their order via a single click. The application automatically generates a formatted WhatsApp message containing the order details and total price, sent directly to the restaurant's WhatsApp number.
- **Lead Capture System:** An exit-intent popup offers a discount incentive in exchange for the customer's email address. This allows management to build a proprietary marketing database and drive repeat business during low-traffic periods.
- **Digital Menu:** A fully responsive, mobile-first, and text-based menu. Unlike PDF or image-based menus, this structure is indexed by search engines, improving local SEO and making the restaurant discoverable when users search for specific dishes or locations.
- **Reservation System:** A table booking form that validates Kenyan phone number formats and routes reservation details directly to the restaurant's WhatsApp.
- **Local SEO and Trust Signals:** Integration of Google Maps location, click-to-call phone numbers, and display of the 4.8-star Google review rating to establish credibility.

## Technology Stack

- **Framework:** Next.js 16 (App Router)
- **Language:** React 19, TypeScript
- **Styling:** Tailwind CSS v4 (Custom brand theme: Black, Cream, Gold)
- **Icons:** lucide-react
- **Typography:** DM Serif Display (Headings) and Poppins (Body)

## Local Development

Ensure you have Node.js version 20.9 or newer installed.

```bash
npm install
npm run dev