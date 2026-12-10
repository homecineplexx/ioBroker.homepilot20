'use strict';

const { expect } = require('chai');
const httpRequest = require('../lib/http-client');

describe('HTTP client', () => {
    it('normalizes the adapter header array and returns response data', async () => {
        let received;
        const fakeFetch = async (url, options) => {
            received = { url, options };
            return {
                status: 200,
                headers: {
                    getSetCookie: () => ['session=test'],
                    get: () => null
                },
                text: async () => '{"ok":true}'
            };
        };

        const result = await httpRequest({
            method: 'GET',
            uri: 'http://homepilot.test/devices',
            headers: [{ Cookie: 'session=test' }, { Accept: 'application/json' }]
        }, 10000, fakeFetch);

        expect(received.url).to.equal('http://homepilot.test/devices');
        expect(received.options.headers).to.deep.equal({
            'User-Agent': 'iobroker.homepilot20',
            Cookie: 'session=test',
            Accept: 'application/json'
        });
        expect(received.options.signal).to.be.instanceOf(AbortSignal);
        expect(result).to.deep.equal({
            response: { statusCode: 200, headers: { 'set-cookie': ['session=test'] } },
            body: '{"ok":true}'
        });
    });

    it('always sends a User-Agent and drops headers without value (issue #92)', () => {
        const { buildHeaders } = httpRequest;
        // no password configured -> cookie is undefined and must not be sent as "undefined"
        expect(buildHeaders([{ Cookie: undefined }, { 'Content-Type': 'application/json' }])).to.deep.equal({
            'User-Agent': 'iobroker.homepilot20',
            'Content-Type': 'application/json'
        });
        // an explicit User-Agent of the caller is kept
        expect(buildHeaders({ 'User-Agent': 'node-request', Accept: '*/*' })).to.deep.equal({
            'User-Agent': 'node-request',
            Accept: '*/*'
        });
        expect(buildHeaders({ 'user-agent': 'custom' })).to.deep.equal({ 'user-agent': 'custom' });
        expect(buildHeaders(undefined)).to.deep.equal({ 'User-Agent': 'iobroker.homepilot20' });
    });

    it('builds a Cookie header from Set-Cookie values without attributes', () => {
        const { toCookieHeader } = httpRequest;
        expect(toCookieHeader(['HPSESSION=abc; Path=/; HttpOnly', 'other=1; Max-Age=60']))
            .to.equal('HPSESSION=abc; other=1');
        expect(toCookieHeader('HPSESSION=abc; Path=/')).to.equal('HPSESSION=abc');
        expect(toCookieHeader([])).to.equal(undefined);
        expect(toCookieHeader(null)).to.equal(undefined);
    });
});
