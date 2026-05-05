import artigos from "@/data/artigos.json"
import slugify from "slugify"

export function getArtigos() {
  return artigos.map((artigo) => ({
    ...artigo,
    slug: slugify(artigo.titulo, { lower: true })
  }))
}

export function getArtigoBySlug(slug: string) {
  const artigos = getArtigos()
  return artigos.find((artigo) => artigo.slug === slug)
}