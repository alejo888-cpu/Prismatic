import { useState } from "react";
import andenAntes from "../../../assets/transformaciones/anden-antes.webp";
import andenDespues from "../../../assets/transformaciones/anden-despues.webp";
import senderoAntes from "../../../assets/transformaciones/sendero-antes.webp";
import senderoDespues from "../../../assets/transformaciones/sendero-despues.webp";
import entradaAntes from "../../../assets/transformaciones/entrada-antes.webp";
import entradaDespues from "../../../assets/transformaciones/entrada-despues.webp";
import "./transformaciones.css";

const projects = [
  { name: "Jardín junto al andén", before: andenAntes, after: andenDespues, beforeAlt: "Plantas pequeñas separadas por tierra visible junto al andén", afterAlt: "Helechos, hojas oscuras y cubresuelos llenan el borde del andén" },
  { name: "Borde de un sendero", before: senderoAntes, after: senderoDespues, beforeAlt: "Franja de tierra junto al camino curvo", afterAlt: "Plantas de hoja ancha entre franjas de piedra blanca y ocre" },
  { name: "Jardín de entrada", before: entradaAntes, after: entradaDespues, beforeAlt: "Follaje agrupado junto al acceso cubierto", afterAlt: "Palma y rosetas sobre piedra oscura frente a la entrada" },
];

export default function Transformaciones() {
  const [index, setIndex] = useState(0);
  const [split, setSplit] = useState(50);
  const project = projects[index];
  const inquiry = encodeURIComponent("Hola, vi el proyecto «" + project.name + "» de Prismatic y quisiera algo parecido para mi espacio.");

  return (
    <section className="garden-wrap garden-section transformations" id="transformaciones" aria-labelledby="transform-title">
      <div className="garden-heading">
        <div><p className="garden-label">Antes y después</p><h2 id="transform-title">Así cambió el jardín.</h2></div>
        <a className="garden-link" href={'https://wa.me/573007282538?text=' + inquiry}>Quiero algo así ↗</a>
      </div>
      <div className="project-picker" role="group" aria-label="Elegir transformación">
        {projects.map((item, i) => <button key={item.name} aria-pressed={index === i} onClick={() => { setIndex(i); setSplit(50); }}>{item.name}</button>)}
      </div>
      {index === 0 ? <>
        <div className="project-compare" style={{ "--split": split + "%" }}>
          <img src={project.after} alt={project.afterAlt} loading="lazy" />
          <img className="project-before" src={project.before} alt={project.beforeAlt} loading="lazy" />
          <span className="project-divider" aria-hidden="true"><b>↔</b></span>
          <input type="range" min="0" max="100" value={split} onChange={e => setSplit(Number(e.target.value))}
            aria-label="Comparar antes y después del jardín junto al andén" aria-valuetext={split + "% de la foto anterior visible"} aria-describedby="compare-tip" />
        </div>
        <div className="project-legend"><span>Antes</span><span>Después</span></div>
        <p id="compare-tip">Arrastra la línea o usa las flechas del teclado para comparar.</p>
      </> : <div className="project-pair">
        <figure><img src={project.before} alt={project.beforeAlt} loading="lazy" /><figcaption>Antes</figcaption></figure>
        <figure><img src={project.after} alt={project.afterAlt} loading="lazy" /><figcaption>Después</figcaption></figure>
      </div>}
    </section>
  );
}
