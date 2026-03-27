import Link from "next/link";
import { createClient } from "@/lib/supabase/server";
import type { Film } from "@/types/database";

export default async function FilmsPage() {
  const supabase = await createClient();

  const { data: films } = await supabase
    .from("films")
    .select("*")
    .eq("published", true)
    .order("year", { ascending: false });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-4xl font-bold mb-2">Filmography</h1>
      <p className="text-muted mb-8">All films produced by Rhythm Boyz Entertainment.</p>

      {films && films.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-5">
          {(films as Film[]).map((film) => (
            <Link
              key={film.id}
              href={`/films/${film.id}`}
              className="group block bg-card rounded-xl border border-border overflow-hidden hover:border-primary/50 transition-all hover:shadow-lg hover:shadow-primary/5"
            >
              <div className="aspect-2/3 bg-secondary overflow-hidden">
                {film.poster_url ? (
                  <img
                    src={film.poster_url}
                    alt={film.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-xl font-bold text-primary/30 group-hover:text-primary/50 transition-colors text-center px-2">
                      {film.title}
                    </span>
                  </div>
                )}
              </div>
              <div className="p-3">
                <p className="text-sm font-semibold group-hover:text-primary transition-colors truncate">{film.title}</p>
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-muted">{film.year}</p>
                  {film.genre && <p className="text-xs text-primary truncate">{film.genre}</p>}
                </div>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div className="text-center py-20 text-muted">
          <p className="text-lg">Filmography coming soon.</p>
        </div>
      )}
    </div>
  );
}
