type Tradutor = (texto: string) => Promise<string>;

type ResultadoTraducao = {
    texto: string;
    idioma: "pt" | "en";
};

type Cache = {
    getItem: (chave: string) => Promise<string | null>;
    setItem: (chave: string, valor: string) => Promise<void>;
};

export async function traduzirEfeito(
    textoOriginal: string,
    tradutor: Tradutor,
    cache?: Cache
): Promise<ResultadoTraducao> {
    const chave = `efeito:en:pt:${textoOriginal}`;

    if (cache) {
        try {
            const textoSalvo = await cache.getItem(chave);

            if (textoSalvo !== null) {
                return { texto: textoSalvo, idioma: "pt" };
            }
        } catch {
            // Se a leitura falhar, a tradução ainda pode ser feita.
        }
    }

    try {
        const textoTraduzido = await tradutor(textoOriginal);

        if (cache) {
            try {
                await cache.setItem(chave, textoTraduzido);
            } catch {
                // Uma falha ao salver não impede exibir a tradução.
            }
        }

        return {
            texto: textoTraduzido,
            idioma: "pt",
        };
    } catch {
        return {
            texto: textoOriginal,
            idioma: "en",
        };
    }
}