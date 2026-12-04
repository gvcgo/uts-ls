import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';

/**
 * An abstract base class for actions in HomeKit.
 */
export class HMAction extends ObjectiveC.NSObject{
    /**
     * A unique identifier for the action.
     */
    uniqueIdentifier: Foundation.UUID
    constructor();
}