import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The abstract base class for types that represent flows of network data.
 */
export class NEFilterFlow extends ObjectiveC.NSObject{
    /**
     * The flow’s HTTP URL.
     */
    url: Foundation.URL
    /**
     * A byte string that uniquely identifies the binary for each build of the app that is the source of the flow.
     */
    sourceAppUniqueIdentifier: Foundation.Data
    /**
     * A string containing the identifier of the source app of the flow.
     */
    sourceAppIdentifier: Swift.String
    /**
     * The short version string of the app that is the source of the flow. 
     */
    sourceAppVersion: Swift.String
    /**
     * The initial direction of the flow: incoming or outgoing.
     */
    direction: NetworkExtension.NETrafficDirection
    /**
     * The unique identifier of the flow.
     */
    identifier: Foundation.UUID
    constructor();
}