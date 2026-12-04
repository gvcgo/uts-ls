import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The result from a filter control provider.
 */
export class NEFilterControlVerdict extends NetworkExtension.NEFilterNewFlowVerdict{
    /**
     * Create a verdict that indicates to the system that all of the flow’s data should be allowed to pass to its final destination, and that the filtering rules have been updated.
     * @paramLabel withUpdateRules
     */
    static allow(withUpdateRules: Swift.Bool): NetworkExtension.NEFilterControlVerdict;
    /**
     * Create a verdict that indicates to the system that all of the flow’s data should be dropped, and that the filtering rules have been updated.
     * @paramLabel withUpdateRules
     */
    static drop(withUpdateRules: Swift.Bool): NetworkExtension.NEFilterControlVerdict;
    /**
     * Create a verdict that indicates to the system that the filtering rules have been updated, and that the Filter Data Provider needs to make a decision about the flow’s data.
     */
    static updateRules(): NetworkExtension.NEFilterControlVerdict;
    constructor();
}