export * from "./Event"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as NetworkExtension from 'NetworkExtension';

/**
 * The report of the data provider’s action on a flow.
 */
export class NEFilterReport extends ObjectiveC.NSObject{
    /**
     * The flow on which the associated action was taken.
     */
    flow: NetworkExtension.NEFilterFlow
    /**
     * The action taken on the reported flow.
     */
    action: NetworkExtension.NEFilterAction
    /**
     * The type of event indicated by this report.
     */
    event: NetworkExtension.NEFilterReport.Event
    /**
     * The number of inbound bytes received from the flow.
     */
    bytesInboundCount: Swift.Int
    /**
     * The number of outbound bytes sent on the flow.
     */
    bytesOutboundCount: Swift.Int
    constructor();
}