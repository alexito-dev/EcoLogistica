import type { ReactNode } from 'react'

interface Props {
  /** Contexto de la vista, en una o dos palabras (p. ej. «Conducción»). */
  seccion: string
  titulo: string
  subtitulo: string
  accion?: ReactNode
}

/** Encabezado de página: contexto, título, descripción y acciones de la vista, sin decoración. */
export default function Hero({ seccion, titulo, subtitulo, accion }: Props) {
  return (
    <section className="hero aparecer" aria-labelledby="titulo-pagina">
      <div className="hero__texto">
        <p className="hero__eyebrow">{seccion}</p>
        <h1 id="titulo-pagina">{titulo}</h1>
        <p className="hero__subtitulo">{subtitulo}</p>
      </div>
      {accion && <div className="hero__accion">{accion}</div>}
    </section>
  )
}
