import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The result from a filter data provder after the initial examination of a flow.
 */
export class NEFilterNewFlowVerdict extends NetworkExtension.NEFilterVerdict{
    /**
     * Create a verdict that indicates to the system that the Filter Data Provider needs more information before it can make a decision about a new flow.
     */
    static needRules(): NetworkExtension.NEFilterNewFlowVerdict;
    /**
     * Create a verdict that indicates to the system that the all of the new flow’s data should be allowed to pass to its final destination.
     */
    static allow(): NetworkExtension.NEFilterNewFlowVerdict;
    /**
     * Create a verdict that indicates to the system that all of the new flow’s data should dropped, and the user should not be given the opportunity to request access.
     */
    static drop(): NetworkExtension.NEFilterNewFlowVerdict;
    /**
     * Create a verdict that indicates to the system that all of the new flow’s data should be dropped, but allow the user to request access by tapping or clicking on a URL.
     * @paramLabel withRemediationURLMapKey
     * @paramLabel remediationButtonTextMapKey
     */
    static remediateVerdict(withRemediationURLMapKey: Swift.String, remediationButtonTextMapKey: Swift.String): NetworkExtension.NEFilterNewFlowVerdict;
    /**
     * Create a verdict that indicates to the system that all of the new flow’s data should be allowed to pass to its final destination, but a string should first be appended to the new flow’s request URL.
     * @paramLabel withMapKey
     */
    static urlAppendStringVerdict(withMapKey: Swift.String): NetworkExtension.NEFilterNewFlowVerdict;
    /**
     * Create a verdict that indicates to the system that the filter needs to make a decision about a new flow after seeing a portion of the flow's data.
     * @paramLabel withFilterInbound
     * @paramLabel peekInboundBytes
     * @paramLabel filterOutbound
     * @paramLabel peekOutboundBytes
     */
    static filterDataVerdict(withFilterInbound: Swift.Bool, peekInboundBytes: Swift.Int, filterOutbound: Swift.Bool, peekOutboundBytes: Swift.Int): NetworkExtension.NEFilterNewFlowVerdict;
    constructor();
}