'use strict';

/**
 * A HomePilot refresh consists of multiple independent API requests. The
 * station is only considered reachable when none of the latest request
 * results reports an error.
 *
 * @param {Map<string, boolean>} statusBySource true per source means the last request of that source failed
 * @returns {boolean} true if at least one source failed (station unreachable)
 */
function getAggregateConnectionStatus(statusBySource) {
    return Array.from(statusBySource.values()).some(Boolean);
}

module.exports = getAggregateConnectionStatus;
module.exports.countFailedSources = function countFailedSources(statusBySource) {
    return Array.from(statusBySource.values()).filter(Boolean).length;
};
