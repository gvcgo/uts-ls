import * as ObjectiveC from 'ObjectiveC';
import * as NetworkExtension from 'NetworkExtension';
import * as Swift from 'Swift';

/**
 * The abstract base class for filter verdict classes. 
 */
export class NEFilterVerdict extends ObjectiveC.NSObject{
    /**
     * A Boolean that indicates whether to send a report to the control provider when processing this verdict.
     */
    shouldReport: Swift.Bool
    constructor();
}