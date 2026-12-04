import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * A programmatic interface for objects that represent a telephony action associated with a call object.
 */
export class CXCallAction extends CallKit.CXAction{
    /**
     * The unique identifier for the call associated with the action.
     */
    callUUID: Foundation.UUID
    /**
     * Creates a new action for a call with data in an unarchiver.
     * @paramLabel call
     */
    constructor(call: Foundation.UUID);
    /**
     * Creates a new action for a call with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}