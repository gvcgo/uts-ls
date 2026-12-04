import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * 
 associates properties of network connections with an action.
 */
export class NEEvaluateConnectionRule extends ObjectiveC.NSObject{
    /**
     * Initialize an 
 instance with a list of destination host domains and an action.
     * @paramLabel matchDomains
     * @paramLabel andAction
     */
    constructor(matchDomains: Swift.String[], andAction: NetworkExtension.NEEvaluateConnectionRuleAction);
    /**
     * The action to take if the properties of the network connection being established match the rule.
     */
    action: NetworkExtension.NEEvaluateConnectionRuleAction
    /**
     * An array of domains used to match the destination hostname of connections. If the destination hostname of a connection matches any of the domains in the array, then the connection matches the rule. Each domain is matched against the destination hostname using suffix matching, and each label in the domain must match an entire label in the hostname. For example, the domain 
 will match the hostname 
 but not 
.
     */
    matchDomains: Swift.String[]
    /**
     * If the rule matches the connection being established and the action is 
, the DNS servers specified in this array are used to resolve the destination hostname of the connection while evaluating connectivity to the destination of the connection. If the resolution fails for any reason, the VPN is started.
     */
    useDNSServers: Swift.String[]
    /**
     * An HTTP or HTTPS URL. If the rule matches the connection being established and the action is 
 and a request sent to this URL results in a response with an HTTP response code other than 200, then the VPN is started.
     */
    probeURL: Foundation.URL
    /**
     * Initialize an 
 instance with a list of destination host domains and an action.
     */
    constructor();
}