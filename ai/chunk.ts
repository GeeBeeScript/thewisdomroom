export function splitIntoChunks(text: string, maxChars = 12000) {
    const paragraphs = text.split(/\n{2,}/)
    const chunks: string[] = []
    let current = ""
    for (const p of paragraphs) {
        if (current && current.length + p.length + 2 > maxChars) {
            chunks.push(current)
            current = p
        } else {
            current = current ? `${current}\n\n${p}` : p
        }
    }
    if (current) chunks.push(current)
    return chunks
}