import { NitroTranslate } from "@nitro-mlkit/translation";
import { traduzirComMlKit } from "../traduzirComMlKit";

jest.mock("@nitro-mlkit/translation", () => ({
    NitroTranslate: {
        translate: jest.fn(),
    },
}));

test("solicita ao ML Kit a tradução de inglês para português", async () => {
    jest.mocked(NitroTranslate.translate).mockResolvedValue(
        "Pode paralisar o alvo."
    );

    const resultado = await traduzirComMlKit(
        "Has a chance to paralyze the target."
    );

    expect(NitroTranslate.translate).toHaveBeenCalledWith(
        "Has a chance to paralyze the target.",
        "en",
        "pt"
    );
    expect(resultado).toBe("Pode paralisar o alvo.");
});