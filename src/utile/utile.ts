import type {Film} from "@/api/generated/films.ts";

// TODO a mettre dans le serveur premierePhrase ???
export const premierePhrase = (films: Film[]) => {
    return films.map(film => ({
            ...film,
            synopsis: film.synopsis?.split(/[.!?]/)[0]?.trim() + '...'
        })
    )
}

