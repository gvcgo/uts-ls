import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The principal class for a filter data provider extension.
 */
export class NEFilterDataProvider extends NetworkExtension.NEFilterProvider{
    /**
     * Make a filtering decision for a newly-created flow of network content.
     * @paramLabel _
     */
    handleNewFlow(param1: NetworkExtension.NEFilterFlow): NetworkExtension.NEFilterNewFlowVerdict;
    /**
     * Make a filtering decision about a chunk of inbound data.
     * @paramLabel from
     * @paramLabel readBytesStartOffset
     * @paramLabel readBytes
     */
    handleInboundData(from: NetworkExtension.NEFilterFlow, readBytesStartOffset: Swift.Int, readBytes: Foundation.Data): NetworkExtension.NEFilterDataVerdict;
    /**
     * Make a filtering decision about a chunk of outbound data.
     * @paramLabel from
     * @paramLabel readBytesStartOffset
     * @paramLabel readBytes
     */
    handleOutboundData(from: NetworkExtension.NEFilterFlow, readBytesStartOffset: Swift.Int, readBytes: Foundation.Data): NetworkExtension.NEFilterDataVerdict;
    /**
     * Make a filtering decision after seeing all of the inbound data for a flow.
     * @paramLabel for
     */
    handleInboundDataComplete(_for: NetworkExtension.NEFilterFlow): NetworkExtension.NEFilterDataVerdict;
    /**
     * Make a filtering decision after seeing all of the outbound data for a flow.
     * @paramLabel for
     */
    handleOutboundDataComplete(_for: NetworkExtension.NEFilterFlow): NetworkExtension.NEFilterDataVerdict;
    /**
     * Handle a remediation request.
     * @paramLabel for
     */
    handleRemediation(_for: NetworkExtension.NEFilterFlow): NetworkExtension.NEFilterRemediationVerdict;
    /**
     * Handle a rules changed event.
     */
    handleRulesChanged(): void;
    constructor();
}