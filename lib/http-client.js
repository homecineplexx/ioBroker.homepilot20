'use strict';

function normalizeHeaders(headers) {
    if (!Array.isArray(headers)) {
        return headers || {};
    }
    return Object.assign({}, ...headers);
}

/**
 * Small compatibility wrapper for the request-style options used by the
 * adapter. It uses the Node.js fetch implementation and always applies a
 * request timeout.
 *
 * @param {string | {uri: string, method?: string, headers?: object | object[], body?: string}} options
 * @param {number} timeout
 * @param {typeof fetch} fetchImplementation
 */
async function request(options, timeout = 10000, fetchImplementation = fetch) {
    const requestOptions = typeof options === 'string' ? { uri: options } : options;
    const response = await fetchImplementation(requestOptions.uri, {
        method: requestOptions.method || 'GET',
        headers: normalizeHeaders(requestOptions.headers),
        body: requestOptions.body,
        signal: AbortSignal.timeout(timeout)
    });
    const body = await response.text();
    const setCookie = typeof response.headers.getSetCookie === 'function'
        ? response.headers.getSetCookie()
        : response.headers.get('set-cookie');

    return {
        response: {
            statusCode: response.status,
            headers: { 'set-cookie': setCookie }
        },
        body
    };
}

/**
 * Convert Set-Cookie response header(s) into a value usable as Cookie
 * request header: only the "name=value" pairs, without attributes such as
 * Path or HttpOnly.
 *
 * @param {string | string[] | null | undefined} setCookie
 * @returns {string | undefined}
 */
function toCookieHeader(setCookie) {
    if (!setCookie) {
        return undefined;
    }
    const cookies = (Array.isArray(setCookie) ? setCookie : [setCookie])
        .map(entry => String(entry).split(';')[0].trim())
        .filter(Boolean);
    return cookies.length > 0 ? cookies.join('; ') : undefined;
}

module.exports = request;
module.exports.normalizeHeaders = normalizeHeaders;
module.exports.toCookieHeader = toCookieHeader;
