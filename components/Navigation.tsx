"use client";

import { useEffect, useRef, useState } from "react";
import { contact, number, profile, sections } from "@/data/portfolio";
import { Brand, Icon, Talk } from "./ui";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit", minute: "2-digit", hourCycle: "h23", timeZone: profile.timezone,
});

function LocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () => setTime(formatter.format(new Date()));
    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);
  return <span className="location">{profile.city}<time dateTime={time || undefined}>{time || "--:--"} WIB</time></span>;
}

export default function Navigation() {
  const ref = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("home");

  function show() {
    const section = sections.filter(([id]) =>
      (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= innerHeight / 3
    ).at(-1);
    setCurrent(section?.[0] ?? "home");
    ref.current?.showModal();
    setOpen(true);
    ref.current?.querySelector("button")?.focus();
  }
  function close() {
    ref.current?.close();
    setOpen(false);
    trigger.current?.focus({ preventScroll: true });
  }

  return <>
    <header className="mast">
      <Brand href="#home" />
      <LocalTime />
      <a className="address" href={contact.email}>{contact.email.slice(7)}</a>
      <Talk />
      <button className="menu-toggle" ref={trigger} aria-label="Open navigation" aria-expanded={open}
        aria-controls="menu" aria-haspopup="dialog" onClick={show}><Icon name="menu" /></button>
    </header>
    <noscript>
      <nav className="static-nav" aria-label="Site navigation">
        {sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
      </nav>
    </noscript>
    <dialog id="menu" ref={ref} aria-label="Site navigation"
      onCancel={event => { event.preventDefault(); close(); }}
      onClick={event => { if ((event.target as Element).closest("a")) close(); }}
      onKeyDown={event => {
        if (event.key !== "Tab") return;
        const items = event.currentTarget.querySelectorAll<HTMLElement>("a,button");
        const first = items[0], last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault(); last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault(); first.focus();
        }
      }}>
      <div className="shell menu-inner">
        <div className="mast flex justify-between">
          <Brand href="#home" />
          <button aria-label="Close navigation" onClick={close}><Icon name="close" /></button>
        </div>
        <nav>{sections.map(([id, label], index) =>
          <a key={id} href={`#${id}`} aria-label={label} aria-current={current === id ? "location" : undefined}>
            <small aria-hidden="true">{number(index)}</small>
            <span><strong data-label={label}>{label}</strong></span>
            <Icon />
          </a>)}
        </nav>
        <div className="menu-bottom">
          <a href={contact.email}>{contact.email.slice(7)}</a>
          <span>{profile.city} &nbsp; / &nbsp; WIB</span>
        </div>
      </div>
    </dialog>
  </>;
}
