"use client";

import { useEffect, useState } from "react";
import { useBeautyHolidayMotion } from "./BeautyHolidayMotion";

const START = Date.parse("2026-12-01T00:00:00-04:00");
const END = Date.parse("2026-12-27T00:00:00-04:00");

export function useBeautyChristmas(suppressed = false) {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const sync = () => {
      const now = Date.now();
      const enabled = !suppressed && now >= START && now < END;
      setActive(enabled);
      document.body.classList.toggle("beauty-christmas", enabled);
    };
    sync();
    const interval = window.setInterval(sync, 15000);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("focus", sync);
    return () => {
      window.clearInterval(interval);
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("focus", sync);
      document.body.classList.remove("beauty-christmas");
    };
  }, [suppressed]);
  useBeautyHolidayMotion(active);
  return active;
}

const glints = Array.from({length: 14}, (_, i) => ({
  x: i % 2 === 0 ? 4 + (i * 11 % 19) : 79 + (i * 13 % 17), y: 10 + (i * 19 % 77), size: 2 + (i % 4),
  delay: -(i * .83), duration: 5 + (i % 5),
}));

export function BeautyChristmasHero() {
  return <div className="beauty-festive-hero" aria-hidden="true">
    <div className="beauty-festive-ornaments">
      {[{x:9,size:42,length:67,tone:"champagne"},{x:19,size:27,length:42,tone:"pearl"},{x:86,size:29,length:48,tone:"pearl"},{x:94,size:38,length:76,tone:"champagne"}].map((item,i) =>
        <span key={i} className={"beauty-festive-drop beauty-festive-drop--"+item.tone}
          style={{left:item.x+"%","--drop-size":item.size+"px","--drop-length":item.length+"px",animationDelay:-i*1.7+"s"} as React.CSSProperties}>
          <span className="beauty-festive-bauble"/>
        </span>)}
    </div>
    {glints.map((g,i)=><span className="beauty-festive-glint" key={i} style={{left:g.x+"%",top:g.y+"%",width:g.size,height:g.size,animationDelay:g.delay+"s",animationDuration:g.duration+"s"}}/>)}
  </div>;
}

export function BeautyHolidaySignature({footer=false}:{footer?:boolean}) {
  return <div className={"beauty-holiday-signature"+(footer?" beauty-holiday-signature--footer":"")}>
    <svg viewBox="0 0 100 20" aria-hidden="true" focusable="false">
      <path d="M1 10H39 M61 10H99" fill="none" stroke="currentColor" strokeWidth=".65"/>
      <path d="M50 1 Q52 8 59 10 Q52 12 50 19 Q48 12 41 10 Q48 8 50 1Z" fill="currentColor"/>
      <circle cx="35" cy="10" r="1.2" fill="currentColor"/><circle cx="65" cy="10" r="1.2" fill="currentColor"/>
    </svg>
    <span>{footer?"Felices fiestas":"Edición Navidad · 2026"}</span>
    {footer&&<p>Que estas fiestas estén llenas de belleza, serenidad y momentos para ti.</p>}
  </div>;
}
