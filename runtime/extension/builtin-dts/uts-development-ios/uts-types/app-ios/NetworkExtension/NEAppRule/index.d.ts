import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The identity of an app whose traffic is to be routed through the tunnel.
 */
export class NEAppRule extends ObjectiveC.NSObject{
    /**
     * Create an app rule that matches an app with a given signing identifier and a given designated requirement.
     * @paramLabel signingIdentifier
     */
    constructor(signingIdentifier: Swift.String);
    /**
     * The signing identifier of the app that matches the rule.
     */
    matchSigningIdentifier: Swift.String
    /**
     * The file system path of the app that matches the rule.
     */
    matchPath: Swift.String
    /**
     * The hostname domains that match the rule.
     */
    matchDomains: any[]
    /**
     * Create an app rule that matches an app with a given signing identifier and a given designated requirement.
     */
    constructor();
}