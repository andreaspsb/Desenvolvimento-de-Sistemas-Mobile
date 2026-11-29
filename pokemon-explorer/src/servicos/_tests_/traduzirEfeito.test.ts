import { traduzirEfeito } from "../traduzirEfeito";

test("mantém o efeito em inglês quando a tradução falha", async () => {
    const tradutor = jest.fn().mockRejectedValue(
        new Error("Modelo de tradução indisponível")
    );

    const resultado = await traduzirEfeito(
        "Has a chance to paralyze the target.",
        tradutor
    );

    expect(resultado).toEqual({
        texto: "Has a chance to paralyze the target.",
        idioma: "en",
    });
});

test("retorna o efeito traduzido em português", async () => {
    const tradutor = jest.fn().mockResolvedValue(
        "Pode paralisar o alvo."
    );

    const resultado = await traduzirEfeito(
        "Has a chance to paralyze the target.",
        tradutor
    );

    expect(tradutor).toHaveBeenCalledWith(
        "Has a chance to paralyze the target."
    );
    expect(resultado).toEqual({
        texto: "Pode paralisar o alvo.",
        idioma: "pt",
    });
});

test("usa a tradução salva sem chamar o tradutor", async () => {
    const cache = {
        getItem: jest.fn().mockResolvedValue("Pode paralisar o alvo."),
        setItem: jest.fn(),
    };
    const tradutor = jest.fn();

    const resultado = await traduzirEfeito(
        "May paralyze the target.",
        tradutor,
        cache
    );

    expect(cache.getItem).toHaveBeenCalledWith(
        "efeito:en:pt:May paralyze the target."
    );
    expect(tradutor).not.toHaveBeenCalled();
    expect(resultado).toEqual({
        texto: "Pode paralisar o alvo.",
        idioma: "pt",
    });
});

test("traduz e salva o resultado quando ele não está no cache", async () => {
    const cache = {
        getItem: jest.fn().mockResolvedValue(null),
        setItem: jest.fn().mockResolvedValue(undefined),
    };
    const tradutor = jest.fn().mockResolvedValue("Pode paralisar o alvo.");

    const resultado = await traduzirEfeito(
        "May paralyze the target.",
        tradutor,
        cache
    );

    expect(tradutor).toHaveBeenCalledWith("May paralyze the target.");
    expect(cache.setItem).toHaveBeenCalledWith(
        "efeito:en:pt:May paralyze the target.",
        "Pode paralisar o alvo."
    );
    expect(resultado).toEqual({
        texto: "Pode paralisar o alvo.",
        idioma: "pt",
    });
});