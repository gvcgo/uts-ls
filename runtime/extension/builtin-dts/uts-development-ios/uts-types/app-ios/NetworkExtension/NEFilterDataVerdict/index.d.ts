import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The result from a filter data provder for subsequent chunks of data on a flow.
 */
export class NEFilterDataVerdict extends NetworkExtension.NEFilterVerdict{
    /**
     * Creates a verdict that tells the system to pass the current chunk of network data and all subsequent data for the current flow to its final destination.
     */
    static allow(): NetworkExtension.NEFilterDataVerdict;
    /**
     * Creates a verdict that tells the system to drop the current chunk of network data and all subsequent data for the current flow.
     */
    static drop(): NetworkExtension.NEFilterDataVerdict;
    /**
     * Creates a verdict to drop the current chunk of network data and all subsequent data for the current flow, and provides a remediation URL.
     * @paramLabel withRemediationURLMapKey
     * @paramLabel remediationButtonTextMapKey
     */
    static remediateVerdict(withRemediationURLMapKey: Swift.String, remediationButtonTextMapKey: Swift.String): NetworkExtension.NEFilterDataVerdict;
    /**
     * Creates a verdict that tells the system to pass a chunk of network data to its final destination, and specifies the next chunk of data to provide.
     * @paramLabel passBytes
     * @paramLabel peekBytes
     */
    constructor(passBytes: Swift.Int, peekBytes: Swift.Int);
    /**
     * Creates a verdict that tells the system that the Filter Control Provider needs to update the rules before making a decision about the flow’s data.
     */
    static needRules(): NetworkExtension.NEFilterDataVerdict;
    /**
     * Creates a verdict that tells the system to pass a chunk of network data to its final destination, and specifies the next chunk of data to provide.
     */
    constructor();
}