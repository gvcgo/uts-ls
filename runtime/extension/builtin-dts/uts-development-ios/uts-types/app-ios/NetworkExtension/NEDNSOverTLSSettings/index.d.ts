import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * The DNS resolver settings for a DNS-over-TLS server.
 */
export class NEDNSOverTLSSettings extends NetworkExtension.NEDNSSettings{
    /**
     * The TLS name of a DNS-over-TLS server.
     */
    serverName: Swift.String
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