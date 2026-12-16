"use client";

import { BeautyNewYearArt, BeautyNewYearClasp } from "./BeautyNewYear";
import { useMemo, useState } from "react";
import { publishedBeautyPackages, type CatalogPackage, type CatalogCategory } from "@/data/catalog";
import { getCatalogImage } from "@/data/catalog/media";

type Category = "all" | CatalogCategory;
const PAGE_SIZE = 6;
const categoryOptions: { value: Category; label: string }[] = [
  { value: "all", label: "Todos" },
  { value: "facial", label: "Faciales" },
  { value: "corporal", label: "Corporales" },
];
const normalized = (text: string) => text.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase();
function sessionText(item:CatalogPackage) {
  if(item.sessions.mode === "fixed" && item.sessions.total !== null)
    return item.sessions.total === 1 ? "1 sesión" : item.sessions.total + " sesiones";
  return item.sessions.mode === "per_procedure" ? "Sesiones por técnica" : "Sesiones: consultar";
}

export function CatalogSection({onConsult,newYear=false}:{onConsult:(packageName:string)=>void;newYear?:boolean}) {
  const [category,setCategory] = useState<Category>("all");
  const [search,setSearch] = useState("");
  const [limit,setLimit] = useState(PAGE_SIZE);

  const filtered = useMemo(() => {
    const q = normalized(search.trim());
    const result = publishedBeautyPackages.filter(item => (
      (category === "all" || item.category === category) &&
      (!q || normalized([item.name,...item.includedProcedures].join(" ")).includes(q))
    ));
    return result;
  },[category,search]);
  const shown = filtered.slice(0,limit);
  const remaining = filtered.length - shown.length;
  const numberIn = (value:Category) => value === "all"
    ? publishedBeautyPackages.length
    : publishedBeautyPackages.filter(item=>item.category===value).length;

  return (
    <section className="services catalog-section" id="tratamientos" aria-labelledby="services-title">
      <div className="wrap">
        <div className="section-head catalog-section__heading" data-reveal>
          <div className="eyebrow">Catálogo Equilibria Beauty</div>
          <h2 className="section-title" id="services-title">Tratamientos <em>faciales y corporales.</em></h2>
          <p className="section-desc">Explora el catálogo de estética facial y corporal de Equilibria Beauty en La Paz. Compara los procedimientos incluidos en cada paquete y consulta con nuestro equipo las sesiones y opciones de cuidado personal.</p>
          <div className="catalog-overview">
            <span><strong>{numberIn("facial")}</strong> faciales</span><span className="catalog-overview__divider" aria-hidden="true" />
            <span><strong>{numberIn("corporal")}</strong> corporales</span><span className="catalog-overview__divider" aria-hidden="true" />
            <span><strong>{numberIn("all")}</strong> paquetes</span>
          </div>
        </div>

        {newYear && <div className="bny-catalog-band"><span aria-hidden="true" className="bny-band-line" /><span>Edición Año Nuevo · 2027</span><span aria-hidden="true" className="bny-band-line" /></div>}
        <div className="catalog-controls">
          <div className="catalog-categories" role="group" aria-label="Filtrar paquetes por categoría">
            {categoryOptions.map(option => (
              <button type="button" key={option.value} className="catalog-tab" aria-pressed={category===option.value}
                onClick={() => {setCategory(option.value);setLimit(PAGE_SIZE);}}>
                {option.label} <span>{numberIn(option.value)}</span>
              </button>
            ))}
          </div>
          <div className="catalog-tools">
            <label className="catalog-search">
              <span className="catalog-sr-only">Buscar paquete o procedimiento</span>
              <span aria-hidden="true" className="catalog-search__icon">⌕</span>
              <input type="search" value={search} placeholder="Buscar tratamiento..."
                onChange={e=>{setSearch(e.target.value);setLimit(PAGE_SIZE);}} />
            </label>
          </div>
        </div>
        <p className="catalog-result-count" aria-live="polite" aria-atomic="true">
          {filtered.length} {filtered.length===1?"paquete encontrado":"paquetes encontrados"}
        </p>
        {shown.length > 0 ? (
          <div className="catalog-grid">
            {shown.map((item,index)=>(
              <article key={item.id} className="catalog-card" data-holiday-ornament={publishedBeautyPackages.indexOf(item) % 6} aria-labelledby={"catalog-title-"+item.id}>
                <div className="catalog-card__image">
                  {newYear && <BeautyNewYearArt variant="catalog" />}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={getCatalogImage(item).src}
                    alt={getCatalogImage(item).alt}
                    width={672}
                    height={448}
                    loading="lazy"
                    decoding="async"
                  />
                </div>
                {newYear && <BeautyNewYearClasp />}
                <div className="catalog-card__top">
                  <span className="catalog-card__number">{String(index+1).padStart(2,"0")}</span>
                  <span className={"catalog-card__category catalog-card__category--"+item.category}>
                    {item.category==="facial"?"Facial":"Corporal"}
                  </span>
                </div>
                <div className="catalog-card__heading">
                  <h3 id={"catalog-title-"+item.id}>{item.name}</h3>
                  <p>{sessionText(item)}</p>
                </div>
                <div className="catalog-card__preview">
                  <span className="catalog-card__eyebrow">INCLUYE</span>
                  <ul>{item.includedProcedures.slice(0,2).map((part,i)=><li key={i}>{part}</li>)}</ul>
                </div>
                <details className="catalog-card__details">
                  <summary>Ver todos los procedimientos <span aria-hidden="true">+</span></summary>
                  <div className="catalog-card__expanded">
                    <ul>{item.includedProcedures.map((part,i)=><li key={i}>{part}</li>)}</ul>
                    {item.sessionBreakdown && (
                      <div className="catalog-card__breakdown">
                        <strong>Distribución por técnica</strong>
                        <ul>{item.sessionBreakdown.map((entry,i)=>(
                          <li key={i}>{entry.procedure}: {entry.quantity} {entry.unit === "sesión" ?
                            (entry.quantity===1?"sesión":"sesiones") : "aplicación indicada"}</li>
                        ))}</ul>
                        <p>Las cantidades por técnica no equivalen necesariamente al número de visitas.</p>
                      </div>
                    )}
                    {item.bonus && item.bonus.length>0 &&
                      <p className="catalog-card__bonus"><strong>Adicional:</strong> {item.bonus.join("; ")}</p>}
                    <p className="catalog-card__source">
                      Catálogo {item.category==="facial"?"facial":"corporal"} · página {item.source.page}
                    </p>
                  </div>
                </details>
                <div className="catalog-card__bottom">
                  <span className="catalog-card__contact-label">Información y disponibilidad</span>
                  <button type="button" onClick={()=>onConsult(item.name)}>
                    Consultar tratamiento <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="catalog-empty">
            <h3>No encontramos paquetes</h3><p>Prueba con otra búsqueda o vuelve al catálogo completo.</p>
            <button type="button" onClick={()=>{setSearch("");setCategory("all");setLimit(PAGE_SIZE);}}>Ver todos los paquetes</button>
          </div>
        )}
        {remaining>0 && (
          <div className="catalog-more">
            <p>Mostrando {shown.length} de {filtered.length} paquetes</p>
            <button type="button" onClick={()=>setLimit(n=>n+PAGE_SIZE)}>
              Mostrar {Math.min(PAGE_SIZE,remaining)} más <span aria-hidden="true">↓</span>
            </button>
          </div>
        )}
        <details className="catalog-disclaimer">
          <summary>Índice completo de tratamientos faciales y corporales</summary>
          <ul>{publishedBeautyPackages.map(item => <li key={item.id}><strong>{item.name}</strong> — {item.includedProcedures.join(", ")}. {sessionText(item)}.</li>)}</ul>
        </details>
        <p className="catalog-disclaimer">
          Los procedimientos provienen de los catálogos de Equilibria. Las imágenes son ilustrativas, no
          fotografías de resultados reales. Consulta la disponibilidad y el número de citas con nuestro equipo.
        </p>
      </div>
    </section>
  );
}
