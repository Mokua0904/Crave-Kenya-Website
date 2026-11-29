import { CalendarDays, Phone, ShoppingBag } from "lucide-react";
import { contact } from "@/data/site";
import { Button, buttonClassName } from "./ui";
import ReserveButton from "./reservation/ReserveButton";

export default function CtaBanner() {
  return (
    <section id="reserve" className="mx-auto mt-6 w-full max-w-[1240px] px-4 sm:px-5">
      <div className="relative flex flex-wrap items-center gap-10 overflow-hidden rounded-t-xl bg-forest-dark px-6 py-8 sm:px-14">
        
        {/* Decorative SVG */}
        <svg
          width="90"
          height="80"
          viewBox="0 0 90 80"
          fill="none"
          className="shrink-0 stroke-gold"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M45 18c-3-5-12-4-12 3 0 6 12 12 12 12s12-6 12-12c0-7-9-8-12-3z" />
          <path d="M20 46h50M45 46v26M35 72h20M10 30v42M10 56h14v16M80 30v42M80 56H66v16" />
        </svg>

        <div className="flex-[1_1_280px]">
          <h2 className="mb-3 font-serif text-[28px] leading-[1.2] text-parchment">
            Craving a Late-Night
            <br />
            Bite?
          </h2>
          <p className="text-[13px] leading-[1.7] text-[#dcd6c6]">
            Whether you want to reserve a table on our balcony or order our famous Beef BBQ Sandwich directly to your door, we are open until 1:00 AM.
          </p>
        </div>

        <div className="relative z-10 flex flex-wrap gap-4 mt-4 sm:mt-0">
          {/* WhatsApp Button - Fixed Visibility */}
          <a
            href="https://wa.me/254756600600?text=Hi%20Crave%20Kenya,%20I'd%20like%20to%20place%20an%20order."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 cursor-pointer items-center justify-center gap-2.5 rounded-md bg-[#25D366] px-6 py-3 text-sm font-bold text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#20bd5a]"
          >
            <ShoppingBag size={18} aria-hidden="true" />
            Order Online
          </a>

          <ReserveButton className={buttonClassName("light")}>
            <CalendarDays size={16} className="text-clay" aria-hidden="true" />
            Reserve a Table
          </ReserveButton>
          
          <Button href={contact.phoneHref} variant="outline-light">
            <Phone size={16} className="fill-current" aria-hidden="true" />
            Call Us
          </Button>
        </div>

        {/* Bottom Right Decorative SVG */}
        <svg
          className="absolute right-2.5 bottom-1.5 stroke-gold opacity-55"
          width="70"
          height="70"
          viewBox="0 0 70 70"
          fill="none"
          aria-hidden="true"
        >
          <path d="M68 68C50 60 40 40 46 20M46 20c-8 4-12 12-10 20M46 20c8 2 14 8 14 18M30 50c-8-4-16-2-20 4M30 50c-2 8 2 14 8 16" />
        </svg>
      </div>
    </section>
  );
}