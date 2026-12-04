import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * A VPN On Demand rule that doesn’t change the status of the VPN.
 */
export class NEOnDemandRuleIgnore extends NetworkExtension.NEOnDemandRule{
    constructor();
}