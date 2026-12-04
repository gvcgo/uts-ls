import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CallKit from 'CallKit';

/**
 * An encapsulation of the act of placing a call on hold or removing a call from hold.
 */
export class CXSetHeldCallAction extends CallKit.CXCallAction{
    /**
     * Creates a new action to place a call on hold with data in an unarchiver.
     * @paramLabel call
     * @paramLabel onHold
     */
    constructor(call: Foundation.UUID, onHold: Swift.Bool);
    /**
     * Creates a new action to place a call on hold with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A Boolean value that indicates whether the call is placed on hold.
     */
    isOnHold: Swift.Bool
}