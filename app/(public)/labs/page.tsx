import Link from "next/link";
import { labs, slugFor } from "./catalog";
import s from "./labs.module.css";
import {
  ShoppingBag,
  CalendarDays,
  Boxes,
  Users,
  House,
  ChartColumn,
  Workflow,
  Smartphone,
  Blocks,
  Utensils,
  Truck,
  Headphones,
  ArrowUpRight,
} from "lucide-react";
const icons = [
  ShoppingBag,
  CalendarDays,
  Boxes,
  Users,
  House,
  ChartColumn,
  Workflow,
  Smartphone,
  Blocks,
  Utensils,
  Truck,
  Headphones,
];
export const metadata = {
  title: "CYBIT Labs — Interactive concept applications",
  description:
    "Try twelve fictional software simulations, from checkout to customer support.",
};
export default function Labs() {
  return (
    <main className={s.root}>
      <small>INTERACTIVE CONCEPTS / 01–12</small>
      <h1>
        CYBIT Labs<span>.</span>
      </h1>
      <p>
        Try a business workflow from both sides of the screen. Every record is
        fictional. Changes stay in this tab.
      </p>
      <div className={s.index}>
        {labs.map((lab, i) => {
          const Icon = icons[i];
          return (
            <Link
              key={lab[0]}
              href={"/labs/" + slugFor(lab)}
              className={s.link}
            >
              <div className={s.preview}>
                <div>
                  <small>CYBIT / {String(i + 1).padStart(2, "0")}</small>
                  <Icon size={50} strokeWidth={1.3} />
                </div>
              </div>
              <div>
                <h2>
                  {lab[0]} <ArrowUpRight />
                </h2>
                <p>{lab[2]}</p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
