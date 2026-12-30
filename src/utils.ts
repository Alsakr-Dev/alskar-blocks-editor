import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs))
}

/** Hex presets that need a dark indicator dot when used as a background. */
const lightHexColors = new Set(['#ffffff', '#f8fafc', '#e2e8f0'])

export function isLightColor(color: string) {
    return lightHexColors.has(color.toLowerCase())
}

/* ------------------------------------------------------------------ */
/* Security helpers — sanitize user-provided URLs and colors before   */
/* they reach href/src/style attributes (Puck JSON data may also be   */
/* rendered server-side outside React, so sanitize at the source).    */
/* ------------------------------------------------------------------ */

const safeLinkProtocols = /^(https?:|mailto:|tel:|sms:)/i
const safeMediaProtocols = /^(https?:|data:image\/)/i
const dangerousProtocols = /^(javascript|data|vbscript|file):/i
const schemePattern = /^[a-z][a-z0-9+.-]*:/i

/**
 * Sanitize a user-provided link target (`href`).
 * - Allows http(s), mailto, tel, sms, and relative/anchor paths.
 * - Auto-prefixes bare domains with `https://`.
 * - Returns '' for dangerous schemes (javascript:, data:, ...) and empty
 *   input; callers should fall back to '#' or skip rendering the link.
 */
export function normalizeLinkHref(value: string) {
    const href = (value || '').trim()
    if (!href) return ''
    if (safeLinkProtocols.test(href)) return href
    // Block XSS vectors such as `javascript:` and `data:` URIs.
    if (dangerousProtocols.test(href)) return ''
    if (/^(\/\/|\/|#|\?)/.test(href)) return href
    return `https://${href}`
}

/**
 * Sanitize a user-provided media URL (`<img src>`, `<video src>`).
 * - Allows http(s), data:image/*, protocol-relative, and relative paths.
 * - Returns '' for dangerous or unknown schemes.
 */
export function sanitizeMediaUrl(value: string) {
    const url = (value || '').trim()
    if (!url) return ''
    if (safeMediaProtocols.test(url)) return url
    // Block XSS vectors such as `javascript:` and `data:text/html` URIs.
    if (dangerousProtocols.test(url)) return ''
    if (schemePattern.test(url)) return ''
    return url
}

/**
 * Sanitize a URL used inside a CSS `url("...")` value. Strips the characters
 * that could break out of the quoted string (quotes, backslashes, newlines)
 * and rejects dangerous schemes. Returns '' when unsafe.
 */
export function sanitizeCssUrl(value: string) {
    const url = (value || '').trim()
    if (!url) return ''
    if (safeMediaProtocols.test(url)) return url.replace(/["'\\[\r\n]/g, '')
    // Block XSS vectors such as `javascript:` and `data:text/html` URIs.
    if (dangerousProtocols.test(url)) return ''
    if (schemePattern.test(url)) return ''
    return url.replace(/["'\\[\r\n]/g, '')
}

/** Only accept well-formed CSS colors (hex, rgb(a), hsl(a), or a keyword). */
const safeColorPattern =
    /^(#[0-9a-f]{3,8}|rgba?\([\d\s.,%/]+\)|hsla?\([\d\s.,%/]+\)|[a-z]{3,20})$/i

export function isSafeColor(value: string) {
    return safeColorPattern.test((value || '').trim())
}

/** Returns the color if it is a safe CSS color, otherwise the fallback. */
export function safeColorOr(value: string, fallback: string) {
    const color = (value || '').trim()
    return isSafeColor(color) ? color : fallback
}