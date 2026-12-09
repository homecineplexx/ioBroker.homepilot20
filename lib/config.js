'use strict';

/**
 * Parse a polling interval from the instance settings.
 *
 * @param {unknown} value configured value, empty means "use fallback"
 * @param {number} fallback interval used when nothing is configured
 * @param {string} name name of the setting for the error message
 * @returns {number} interval in seconds, 0 disables polling
 */
function parsePollInterval(value, fallback, name) {
    if (value === undefined || value === null || String(value).trim() === '') {
        return fallback;
    }
    const parsed = Number(value);
    if (!Number.isInteger(parsed) || parsed < 0) {
        throw new Error(`${name} must be a non-negative integer`);
    }
    return parsed;
}

/**
 * Build the HomePilot address from the configured host and optional port.
 *
 * @param {unknown} host configured host or IP, empty means homepilot.local
 * @param {unknown} port optional port (1-65535)
 * @returns {string} host or host:port
 */
function buildHost(host, port) {
    const normalizedHost =
        host === undefined || host === null || String(host).trim() === '' ? 'homepilot.local' : String(host).trim();
    if (port === undefined || port === null || String(port).trim() === '') {
        return normalizedHost;
    }
    const normalizedPort = Number(port);
    if (!Number.isInteger(normalizedPort) || normalizedPort < 1 || normalizedPort > 65535) {
        throw new Error('HomePilot port must be an integer between 1 and 65535');
    }
    return `${normalizedHost}:${normalizedPort}`;
}

module.exports = { buildHost, parsePollInterval };
