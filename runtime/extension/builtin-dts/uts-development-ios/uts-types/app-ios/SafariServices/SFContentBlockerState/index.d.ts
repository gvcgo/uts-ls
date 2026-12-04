import * as ObjectiveC from 'ObjectiveC';
import * as SafariServices from 'SafariServices';
import * as Swift from 'Swift';

/**
 * The state of a content blocker extension.
 */
export class SFContentBlockerState extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether the content blocker is enabled.
     */
    isEnabled: Swift.Bool
    constructor();
}