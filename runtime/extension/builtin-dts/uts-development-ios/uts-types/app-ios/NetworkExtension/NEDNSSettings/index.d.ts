import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The DNS resolver settings of a network tunnel or a system-wide configuration.
 */
export class NEDNSSettings extends ObjectiveC.NSObject{
    /**
     * The DNS protocol used by the server, such as HTTPS or TLS.
     */
    dnsProtocol: NetworkExtension.NEDNSProtocol
    /**
     * Initialize the 
 object.
     * @paramLabel servers
     */
    constructor(servers: Swift.String[]);
    /**
     * The DNS server IP addresses.
     */
    servers: Swift.String[]
    /**
     * A list of domain strings used to fully qualify single-label host names.
     */
    searchDomains: Swift.String[]
    /**
     * The primary domain of the tunnel.
     */
    domainName: Swift.String
    /**
     * A list of domain strings used to determine which DNS queries will use the DNS resolver settings contained in this object.
     */
    matchDomains: Swift.String[]
    /**
     * A Boolean that specifies if the domains in the 
 list should not be appended to the resolver’s list of search domains.
     */
    matchDomainsNoSearch: Swift.Bool
    /**
     * Initialize the 
 object.
     */
    constructor();
}