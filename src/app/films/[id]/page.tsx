import { notFound } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Film, Trailer } from "@/types/database";

function getEmbedUrl(url: string): string {
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([\w-]+)/
  );
  if (ytMatch) return `https://www.youtube.com/embed/${ytMatch[1]}?rel=0`;
  const vimeoMatch = url.match(/vimeo\.com\/(\d+)/);
  if (vimeoMatch) return `https://player.vimeo.com/video/${vimeoMatch[1]}`;
  return url;
}

export default async function FilmDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();

  const { data } = await supabase
    .from("films")
    .select("*")
    .eq("id", id)
    .eq("published", true)
    .single();

  if (!data) notFound();

  const film = data as Film;

  // Fetch linked trailer if exists
  let trailer: Trailer | null = null;
  if (film.trailer_id) {
    const { data: t } = await supabase
      .from("trailers")
      .select("*")
      .eq("id", film.trailer_id)
      .single();
    trailer = t as Trailer | null;
  }

  // Also try to find a trailer by movie name
  if (!trailer && film.title) {
    const { data: t } = await supabase
      .from("trailers")
      .select("*")
      .ilike("movie_name", film.title)
      .eq("published", true)
      .limit(1)
      .maybeSingle();
    trailer = t as Trailer | null;
  }

  const castMembers = film.cast_list?.split(",").map((c) => c.trim()).filter(Boolean) ?? [];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link href="/films" className="text-sm text-muted hover:text-primary transition-colors mb-6 inline-block">
        &larr; Back to Filmography
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Poster */}
        <div className="md:col-span-1">
          <div className="aspect-2/3 rounded-xl overflow-hidden bg-secondary border border-border">
            {film.poster_url ? (
              <img src={film.poster_url} alt={film.title} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <span className="text-3xl font-bold text-primary/30 text-center px-4">{film.title}</span>
              </div>
            )}
          </div>
        </div>

        {/* Details */}
        <div className="md:col-span-2">
          <h1 className="text-4xl md:text-5xl font-bold mb-2">{film.title}</h1>

          <div className="flex flex-wrap items-center gap-3 mt-3 mb-6">
            <span className="text-lg text-primary font-semibold">{film.year}</span>
            {film.genre && (
              <span className="px-3 py-1 rounded-full bg-accent text-sm text-muted">{film.genre}</span>
            )}
          </div>

          {film.director && (
            <div className="mb-4">
              <p className="text-sm text-muted">Directed by</p>
              <p className="text-lg font-medium">{film.director}</p>
            </div>
          )}

          {film.synopsis && (
            <div className="mb-6">
              <h2 className="text-sm text-muted mb-2">Synopsis</h2>
              <p className="text-foreground/85 leading-relaxed">{film.synopsis}</p>
            </div>
          )}

          {castMembers.length > 0 && (
            <div className="mb-6">
              <h2 className="text-sm text-muted mb-3">Cast</h2>
              <div className="flex flex-wrap gap-2">
                {castMembers.map((name) => (
                  <span
                    key={name}
                    className="px-3 py-1.5 bg-card rounded-lg border border-border text-sm"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Trailer */}
          {trailer && (
            <div className="mt-8">
              <h2 className="text-sm text-muted mb-3">Trailer</h2>
              <div className="aspect-video rounded-xl overflow-hidden bg-black border border-border">
                <iframe
                  src={getEmbedUrl(trailer.video_url)}
                  className="w-full h-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  title={`${film.title} Trailer`}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
