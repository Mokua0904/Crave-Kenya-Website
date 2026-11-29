import Image from "next/image";
import Link from "next/link";
import { NotebookText, ShoppingBag } from "lucide-react";
import { dishes } from "@/data/site";
import { Button, buttonClassName, SectionLabel } from "./ui";

export default function Specialties() {
  return (
    <section
      id="specials"
      className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-4 pt-14 pb-10 sm:px-8 lg:px-10"
    >
      <SectionLabel tone="clay">Guest Favorites</SectionLabel>
      <h2 className="mb-4 text-center font-serif text-[clamp(2rem,3.5vw,2.4rem)] text-forest">
        The Dishes Everyone is Talking About
      </h2>

      <ul className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
        {dishes.map((dish) => (
          <li key={dish.name}>
            {/* Wrapping the entire card in a Link to the menu */}
            <Link
              href="/menu"
              className="group flex h-full flex-col overflow-hidden rounded-xl border border-line bg-white text-center shadow-sm transition-all hover:border-clay/50 hover:shadow-md cursor-pointer"
            >
              <div className="relative aspect-square w-full overflow-hidden">
                <Image
                  src={dish.image}
                  alt={dish.name}
                  width={600}
                  height={660}
                  sizes="(min-width: 1024px) 200px, (min-width: 640px) 33vw, 50vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col px-2.5 pt-3.5 pb-4 sm:px-3.5 sm:pt-4 sm:pb-5">
                <h3 className="mb-2 text-sm font-medium text-forest transition-colors group-hover:text-clay sm:mb-2.5 sm:text-[15px]">
                  {dish.name}
                </h3>
                <p className="text-xs leading-[1.7] text-muted">{dish.description}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-wrap justify-center gap-4">
        <Link
          href="/menu"
          className={buttonClassName("solid", "py-3.5 bg-[#25D366] text-white hover:bg-[#20bd5a] border-none")}
        >
          <ShoppingBag size={16} aria-hidden="true" />
          Start Your Order
        </Link>

        <Button href="/menu" variant="outline" className="py-3.5">
          <NotebookText size={16} aria-hidden="true" />
          View Full Menu
        </Button>
      </div>
    </section>
  );
}