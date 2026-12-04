import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The result from a filter data provider after the user requests remediation for a blocked flow.
 */
export class NEFilterRemediationVerdict extends NetworkExtension.NEFilterVerdict{
    /**
     * Create a verdict that indicates to the system that the Filter Data Provider will allow the flow to pass to its final destination when/if the flow is requested again.
     */
    static allow(): NetworkExtension.NEFilterRemediationVerdict;
    /**
     * Create a verdict that indicates to the system that the Filter Data Provider will continue to block the flow of network data if/when the flow is requested again.
     */
    static drop(): NetworkExtension.NEFilterRemediationVerdict;
    /**
     * Create a verdict that indicates to the system that the Filter Data Provider needs the filtering rules to be updated before it can make a remediation decision about the current flow of network data.
     */
    static needRules(): NetworkExtension.NEFilterRemediationVerdict;
    constructor();
}