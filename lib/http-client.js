'use strict';

/**
 * Merge request-style headers (an object or an array of objects) into one object.
 *
 * @param {object | object[] | undefined} headers headers as object or array of objects
 * @returns {object} merged headers
 */
function normalizeHeaders(headers) {
    if (!Array.isArray(headers)) {
        return headers || {};
    }
    return Object.assign({}, ...headers);
}

/**
 * The HomePilot rejects PUT/POST requests without a User-Agent header with
 * HTTP 500 (see issue #92), so every request sends one unless the caller sets its own.
 */
const DEFAULT_USER_AGENT = 'iobroker.homepilot20';

/**
 * Build the final request headers: merge them, add the default User-Agent and
 * drop headers without a value (e.g. Cookie when no password is configured),
 * which fetch would otherwise send as the text "undefined".
 *
 * @param {object | object[] | undefined} headers headers as object or array of objects
 * @returns {Record<string, string>} headers for fetch
 */
function buildHeaders(headers) {
    const merged = normalizeHeaders(headers);
    const result = {};
    if (!Object.keys(merged).some(name => name.toLowerCase() === 'user-agent')) {
        result['User-Agent'] = DEFAULT_USER_AGENT;
    }
    for (const [name, value] of Object.entries(merged)) {
        if (value !== undefined && value !== null) {
            result[name] = String(value);
        }
    }
    return result;
}

/**
 * Small compatibility wrapper for the request-style options used by the
 * adapter. It uses the Node.js fetch implementation and always applies a
 * request timeout.
 *
 * @param {string | {uri: string, method?: string, headers?: object | object[], body?: string}} options URL or request options
 * @param {number} timeout timeout in milliseconds
 * @param {typeof fetch} fetchImplementation fetch implementation, replaceable for tests
 * @returns {Promise<{response: {statusCode: number, headers: object}, body: string}>} status, Set-Cookie header and body
 */
async function request(options, timeout = 10000, fetchImplementation = fetch) {
    const requestOptions = typeof options === 'string' ? { uri: options } : options;
    const response = await fetchImplementation(requestOptions.uri, {
        method: requestOptions.method || 'GET',
        headers: buildHeaders(requestOptions.headers),
        body: requestOptions.body,
        signal: AbortSignal.timeout(timeout),
    });
    const body = await response.text();
    const setCookie =
        typeof response.headers.getSetCookie === 'function'
            ? response.headers.getSetCookie()
            : response.headers.get('set-cookie');

    return {
        response: {
            statusCode: response.status,
            headers: { 'set-cookie': setCookie },
        },
        body,
    };
}

/**
 * Convert Set-Cookie response header(s) into a value usable as Cookie
 * request header: only the "name=value" pairs, without attributes such as
 * Path or HttpOnly.
 *
 * @param {string | string[] | null | undefined} setCookie Set-Cookie header value(s) of a response
 * @returns {string | undefined} value for the Cookie request header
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
module.exports.buildHeaders = buildHeaders;
module.exports.toCookieHeader = toCookieHeader;
