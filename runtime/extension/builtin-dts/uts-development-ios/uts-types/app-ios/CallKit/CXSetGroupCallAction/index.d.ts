import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CallKit from 'CallKit';

/**
 * An encapsulation of the act of grouping or ungrouping calls.
 */
export class CXSetGroupCallAction extends CallKit.CXCallAction{
    /**
     * Creates a new action to group calls with data in an unarchiver.
     * @paramLabel call
     * @paramLabel callUUIDToGroupWith
     */
    constructor(call: Foundation.UUID, callUUIDToGroupWith: Foundation.UUID);
    /**
     * Creates a new action to group calls with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The unique identifier of the call to be grouped with the call associated with the receiver.
     */
    callUUIDToGroupWith: Foundation.UUID
}