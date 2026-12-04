import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A base class shared by all VPN On Demand rules.
 */
export class NEOnDemandRule extends ObjectiveC.NSObject{
    /**
     * The action of the On Demand Rule.
     */
    action: NetworkExtension.NEOnDemandRuleAction
    /**
     * DNS search domains that identify a network.
     */
    dnsSearchDomainMatch: Swift.String[]
    /**
     * DNS server addresses that identify a network.
     */
    dnsServerAddressMatch: Swift.String[]
    /**
     * An interface type to identify a network.
     */
    interfaceTypeMatch: NetworkExtension.NEOnDemandRuleInterfaceType
    /**
     * SSIDs that identify a network.
     */
    ssidMatch: Swift.String[]
    /**
     * A URL to probe when all other network identifiers match to validate that an expected resource is available.
     */
    probeURL: Foundation.URL
    constructor();
}