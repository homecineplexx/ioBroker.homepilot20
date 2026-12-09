'use strict';

const { createHash } = require('node:crypto');

function sha256(value) {
    return createHash('sha256').update(value).digest('hex');
}

/**
 * Create the two-stage SHA-256 password expected by the HomePilot API.
 *
 * @param {string} password plain text password from the instance settings
 * @param {string} salt password salt returned by the HomePilot
 * @returns {string} salted password hash for the login request
 */
function createSaltedPassword(password, salt) {
    return sha256(salt + sha256(password));
}

module.exports = createSaltedPassword;
