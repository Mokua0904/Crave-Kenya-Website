import type { Metadata } from "next";
import { CalendarCheck, Phone, ShoppingBag } from "lucide-react";
import { contact } from "@/data/site";
import MenuBrowser from "@/components/menu/MenuBrowser";
import ReserveButton from "@/components/reservation/ReserveButton";
import { Button, buttonClassName, Ornament, SectionLabel } from "@/components/ui";

export const metadata: Metadata = {
  title: "Menu | Crave Kenya - Kilimani",
  description:
    "Explore the full menu at Crave Kenya. From our famous Beef BBQ Sandwich and Grilled Steaks to Lotus Freakshakes and Passion Mojitos. Located in Kilimani, Nairobi.",
};

export default function MenuPage() {
  return (
    <main>
      <section className="mx-auto flex w-full max-w-3xl flex-col items-center gap-4 px-4 pt-8 pb-6 text-center sm:pt-12">
        <SectionLabel tone="clay">Kilimani, Nairobi</SectionLabel>
        <h1 className="font-serif text-[clamp(2.5rem,6vw,3.6rem)] leading-tight text-forest">Our Menu</h1>
        <Ornament className="text-gold" />
        <p className="max-w-xl text-[15px] leading-[1.8] text-[#3a3a3a]">
          Discover our signature dishes and refreshing drinks. Whether you are joining us for a relaxing 
          dine-in experience or ordering directly for delivery, everything is prepared fresh in our kitchen.
        </p>
      </section>

      <MenuBrowser />

      <section className="mx-auto mb-16 w-full max-w-6xl px-4 sm:px-8">
        <div className="flex flex-col items-center gap-5 rounded-2xl bg-forest-dark px-6 py-10 text-center sm:px-12">
          <h2 className="font-serif text-[28px] leading-tight text-parchment">Craving something?</h2>
          <p className="max-w-lg text-[13px] leading-[1.7] text-[#dcd6c6]">
            Skip the third-party delivery apps. Order directly from us on WhatsApp to get your food fresh and save on hidden fees, or reserve a table to dine with us.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-2">
            {/* WhatsApp Button - Fixed Visibility */}
            <a
              href="https://wa.me/254756600600?text=Hi%20Crave%20Kenya,%20I'd%20like%20to%20place%20an%20order."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#20bd5a]"
            >
              <ShoppingBag size={18} aria-hidden="true" />
              Order via WhatsApp
            </a>

            <ReserveButton className={buttonClassName("outline-light")}>
              <CalendarCheck size={16} className="text-clay" aria-hidden="true" />
              Reserve a Table
            </ReserveButton>
          </div>
          
          <div className="mt-2 flex flex-col items-center gap-2">
            <Button href={contact.phoneHref} variant="outline-light" className="border-none text-sm hover:bg-white/10">
              <Phone size={14} className="fill-current" aria-hidden="true" />
              Call Us: {contact.phoneDisplay}
            </Button>
            <p className="text-xs text-[#bfc8b4]">Prices in KSh. Taxes as applicable.</p>
          </div>
        </div>
      </section>
    </main>
  );
}