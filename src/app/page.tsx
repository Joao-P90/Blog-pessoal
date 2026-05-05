import Link from "next/link"
import { getArtigos } from "@/lib/artigos"

export const dynamic = "force-static"

export default async function Home() {
  const artigos = getArtigos()

  return (
    <main style={{ padding: "20px" }}>
      <h1>Blog</h1>

      {artigos.map((artigo) => (
        <div key={artigo.id} style={{ marginBottom: "20px" }}>
          <h2>{artigo.titulo}</h2>
          <p>{artigo.descricao}</p>

          <Link href={`/artigos/${artigo.slug}`}>
            Ver artigo
          </Link>
        </div>
      ))}
    </main>
  )
}