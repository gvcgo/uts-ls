import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A VPN On Demand rule that evaluate the app’s connection to determine whether to run its action.
 */
export class NEOnDemandRuleEvaluateConnection extends NetworkExtension.NEOnDemandRule{
    /**
     * An array of 
 objects
     */
    connectionRules: NetworkExtension.NEEvaluateConnectionRule[]
    constructor();
}