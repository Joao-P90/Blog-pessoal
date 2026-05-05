import { getArtigos, getArtigoBySlug } from "@/lib/artigos"
import { notFound } from "next/navigation"

// 🔹 Geração de páginas estáticas
export async function generateStaticParams() {
  const artigos = getArtigos()

  return artigos.map((artigo) => ({
    slug: artigo.slug
  }))
}

// 🔹 SEO DINÂMICO
export async function generateMetadata({ params }: any) {
  const { slug } = await params

  const artigo = getArtigoBySlug(slug)

  if (!artigo) {
    return {
      title: "Artigo não encontrado"
    }
  }

  return {
    title: artigo.titulo,
    description: artigo.descricao
  }
}

// 🔹 PÁGINA DO ARTIGO
export default async function ArtigoPage({ params }: any) {
  const { slug } = await params

  const artigo = getArtigoBySlug(slug)

  if (!artigo) return notFound()

  return (
    <main style={{ padding: "20px" }}>
      <h1>{artigo.titulo}</h1>

      <p><strong>Autor:</strong> {artigo.autor}</p>
      <p><strong>Data:</strong> {artigo.data}</p>

      <hr />

      <p>{artigo.conteudo}</p>
    </main>
  )
}