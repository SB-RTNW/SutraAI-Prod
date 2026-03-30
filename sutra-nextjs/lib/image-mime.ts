/** Infer image MIME from raw base64 bytes (Anthropic vision requires a correct media_type). */
export function detectImageMediaTypeFromBase64(b64: string): 'image/jpeg' | 'image/png' | 'image/gif' | 'image/webp' {
  try {
    const buf = Buffer.from(b64, 'base64')
    if (buf.length < 12) return 'image/jpeg'
    if (buf[0] === 0xff && buf[1] === 0xd8) return 'image/jpeg'
    if (buf[0] === 0x89 && buf[1] === 0x50 && buf[2] === 0x4e && buf[3] === 0x47) return 'image/png'
    if (buf[0] === 0x47 && buf[1] === 0x49 && buf[2] === 0x46) return 'image/gif'
    if (buf[0] === 0x52 && buf[1] === 0x49 && buf[2] === 0x46 && buf[3] === 0x46) return 'image/webp'
    return 'image/jpeg'
  } catch {
    return 'image/jpeg'
  }
}
