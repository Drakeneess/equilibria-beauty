"use client";
import { useEffect, useState } from "react";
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
  return active;
}
export function BeautyNewYearArt(){
  return <div className="bny-art" aria-hidden="true"><span className="bny-frame"/><span className="bny-jewel bny-jewel--left"/><span className="bny-jewel bny-jewel--right"/>{Array.from({length:24},(_,i)=><i className="bny-glint" key={i} style={{left:(i%2?4+i*7%13:83+i*7%13)+"%",top:(4+i*31%92)+"%",width:3+i%4,height:3+i%4,animationDelay:-i*.61+"s"}}/>)}</div>;
}
export function BeautyNewYearEditorial({footer=false}:{footer?:boolean}){
  return <div className={"bny-editorial"+(footer?" bny-editorial--footer":"")}><BeautyNewYearArt/><div className="bny-editorial-copy"><span>{footer?"Equilibria Beauty te desea":"Golden Midnight · Equilibria Beauty"}</span><strong>{footer?"Feliz Año Nuevo":"2027"}</strong><p>{footer?"Un nuevo ciclo de belleza, serenidad y cuidado personal.":"El lujo de comenzar de nuevo."}</p></div></div>;
}
