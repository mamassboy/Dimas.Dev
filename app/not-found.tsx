import { Brand } from "@/components/ui";

export const metadata = { title: "Page not found — DIMAS.DEV" };

export default function NotFound() {
  return <main className="shell missing">
    <header className="mast flex"><Brand /></header>
    <p className="meta text-ice">404 &nbsp; / &nbsp; Page not found</p>
    <h1>This page<br />is missing.</h1>
    <a className="pill" href="/#projects">Back to Work</a>
  </main>;
}
