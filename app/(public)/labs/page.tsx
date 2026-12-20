import Link from "next/link";
import { labs, slugFor } from "./catalog";
import s from "./labs.module.css";
import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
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
        {labs.map((lab) => {
          return (
            <Link
              key={lab[0]}
              href={"/labs/" + slugFor(lab)}
              className={s.link}
            >
              <div className={s.preview}>
                <Image src={"/lab-previews/"+lab[0]+".webp"} alt="" width={840} height={490} unoptimized />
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
