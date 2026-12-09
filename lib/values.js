'use strict';

/**
 * HomePilot reports capability values as strings, even when ioBroker exposes
 * them as numeric states.
 *
 * @param {unknown} value value reported by the HomePilot
 * @returns {number | null} number, or null if the value is empty or invalid
 */
function parseBoostTime(value) {
    if (value === null || value === undefined || String(value).trim() === '') {
        return null;
    }
    const parsed = Number(value);
    return Number.isFinite(parsed) ? parsed : null;
}

module.exports = { parseBoostTime };
