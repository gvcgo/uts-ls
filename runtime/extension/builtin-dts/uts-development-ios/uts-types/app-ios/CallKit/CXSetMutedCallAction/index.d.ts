import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CallKit from 'CallKit';

/**
 * An encapsulation of the act of muting or unmuting a call.
 */
export class CXSetMutedCallAction extends CallKit.CXCallAction{
    /**
     * Creates a new action for a call with data in an unarchiver.
     * @paramLabel call
     * @paramLabel muted
     */
    constructor(call: Foundation.UUID, muted: Swift.Bool);
    /**
     * Creates a new action for a call with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A Boolean value that indicates whether the call is muted.
     */
    isMuted: Swift.Bool
}