import { notFound } from "next/navigation";
import { labs, slugFor } from "../catalog";
import Simulator from "../Simulator";
import s from "../labs.module.css";
type Props = { params: Promise<{ slug: string }> };
async function resolve({ params }: Props) {
  const { slug } = await params;
  return labs.find((x) => slugFor(x) === slug) ?? notFound();
}
export async function generateMetadata(props: Props) {
  const lab = await resolve(props);
  return { title: "CYBIT " + lab[0] + " — Concept Lab", description: lab[2] };
}
export function generateStaticParams() {
  return labs.map((lab) => ({ slug: slugFor(lab) }));
}
export default async function Detail(props: Props) {
  const lab = await resolve(props);
  return (
    <main className={s.product} data-product={lab[0]}>
      <Simulator key={lab[0]} name={lab[0]} />
    </main>
  );
}
