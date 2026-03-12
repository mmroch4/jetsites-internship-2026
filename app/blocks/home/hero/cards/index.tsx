import { cardCn } from "@rescui/card";
import { useTextStyles } from "@rescui/typography";
import { cn } from "~/utils/cn";
import { cardsData as cards } from "./data";

export function Cards() {
  // Display 2 cards when screen width is less than 768px (cart-mobile breakpoint) and all cards when screen width is greater than or equal to 768px
  return (
    <>
      <div className="hidden cart-mobile:grid cart-mobile:grid-cols-12 gap-4 mt-12">
        {cards.map((card) => (
          <Card card={card} key={card.id} />
        ))}
      </div>

      <div className="grid grid-cols-12 cart-mobile:hidden gap-4 mt-12">
        {cards.slice(2).map((card) => (
          <Card card={card} key={card.id} />
        ))}
      </div>
    </>
  );
}

function Card({
  card,
}: {
  card: {
    id: number;
    title: string;
    subTitle: string;
    link: string;
    img: string;
  };
}) {
  const textCn = useTextStyles();

  return (
    <a
      href={card.link}
      className={cn(
        cardCn({
          theme: "dark",
          mode: "classic",
          isClickable: true,
        }),
        "col-span-12 md:col-span-6 lg:col-span-3",
      )}
    >
      <img src={card.img} alt={card.title} />

      <h2 className={cn(textCn("rs-h3"), "mt-4")}>{card.title}</h2>

      <p className={cn(textCn("rs-text-2"), "mt-4")}>
        {card.subTitle}
      </p>
    </a>
  );
}
