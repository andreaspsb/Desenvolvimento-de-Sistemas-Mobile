import { NitroTranslate } from "@nitro-mlkit/translation";

export async function traduzirComMlKit(texto: string): Promise<string> {
    return NitroTranslate.translate(texto, "en", "pt");
}