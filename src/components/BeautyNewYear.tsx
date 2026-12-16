"use client";
import { useEffect, useState } from "react";
import { useBeautyHolidayMotion } from "./BeautyHolidayMotion";
const START = Date.parse("2026-12-27T00:00:00-04:00");
const END = Date.parse("2027-01-03T00:00:00-04:00");
// Preview branch only: set false before production merge.
const PREVIEW = true;
export function useBeautyNewYear() {
  const [active,setActive]=useState(false);
  useEffect(()=>{
    const sync=()=>{const now=Date.now();const enabled=PREVIEW||(now>=START&&now<END);setActive(enabled);document.body.classList.toggle("beauty-new-year",enabled);};
    sync();const timer=window.setInterval(sync,15000);
    window.addEventListener("focus",sync);document.addEventListener("visibilitychange",sync);
    return()=>{window.clearInterval(timer);window.removeEventListener("focus",sync);document.removeEventListener("visibilitychange",sync);document.body.classList.remove("beauty-new-year");};
  },[]);
  useBeautyHolidayMotion(active);
  return active;
}
type ArtVariant = "standard" | "catalog" | "institutional";

export function BeautyNewYearArt({ variant = "standard" }: { variant?: ArtVariant }) {
  const small = variant !== "standard";
  return (
    <div className={`bny-art bny-art--${variant}`} aria-hidden="true">
      <span className="bny-frame" />
      {variant === "standard" && <>
        <span className="bny-jewel bny-jewel--left" />
        <span className="bny-jewel bny-jewel--right" />
      </>}
      {variant !== "standard" && <>
        <span className="bny-fillet bny-fillet--left" />
        <span className="bny-fillet bny-fillet--right" />
      </>}
      {Array.from({ length: small ? 6 : 14 }, (_, i) => (
        <i className="bny-glint" key={i} style={{
          left: (small ? (i % 2 ? 4 : 96) : (i % 2 ? 4 + i * 7 % 13 : 83 + i * 7 % 13)) + "%",
          top: (small ? 16 + Math.floor(i / 2) * 34 : 4 + i * 31 % 92) + "%",
          width: 3 + i % 4,
          height: 3 + i % 4,
          animationDelay: -i * .61 + "s",
        }} />
      ))}
    </div>
  );
}

export function BeautyNewYearClasp() {
  return (
    <div className="bny-catalog-clasp" aria-hidden="true">
      <span className="bny-clasp-line" />
      <span className="bny-clasp-pearl" />
      <span className="bny-clasp-gem"><i /></span>
      <span className="bny-clasp-pearl" />
      <span className="bny-clasp-line" />
    </div>
  );
}

export function BeautyNewYearEditorial({footer=false}:{footer?:boolean}){
  return <div className={"bny-editorial"+(footer?" bny-editorial--footer":"")}><BeautyNewYearArt/>
    {!footer && (
      <svg className="bny-dial" viewBox="0 0 400 400" aria-hidden="true" fill="none" stroke="currentColor">
        <circle cx="200" cy="200" r="195" />
        <circle cx="200" cy="200" r="171" opacity=".5" />
        {Array.from({ length: 60 }, (_, index) => (
          <path key={index} transform={`rotate(${index * 6} 200 200)`}
            d={index % 5 ? "M200 10v5" : "M200 9v16"}
            strokeWidth={index % 5 ? 1 : 2} />
        ))}
        <path fill="currentColor" d="M200 1l5 15-5 15-5-15Z" />
      </svg>
    )}
    <div className="bny-editorial-copy"><span>{footer?"Equilibria Beauty te desea":"Golden Midnight · Equilibria Beauty"}</span><strong>{footer?"Feliz Año Nuevo":"2027"}</strong><p>{footer?"Un nuevo ciclo de belleza, serenidad y cuidado personal.":"El lujo de comenzar de nuevo."}</p></div></div>;
}
