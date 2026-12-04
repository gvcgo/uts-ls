import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';

/**
 * The DNS resolver settings for a DNS-over-HTTPS server.
 */
export class NEDNSOverHTTPSSettings extends NetworkExtension.NEDNSSettings{
    /**
     * The URL of a DNS-over-HTTPS server.
     */
    serverURL: Foundation.URL
    /**
     * A persistent keychain reference to a keychain item containing the certificate and private key components of the DNS client credential.
     */
    identityReference: Foundation.Data
    /**
     * @paramLabel servers
     */
    constructor(servers: Swift.String[]);
    constructor();
}