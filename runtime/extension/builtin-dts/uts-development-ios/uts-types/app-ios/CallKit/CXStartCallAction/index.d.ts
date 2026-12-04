import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CallKit from 'CallKit';

/**
 * An encapsulation of the act of initiating an outgoing call.
 */
export class CXStartCallAction extends CallKit.CXCallAction{
    /**
     * Creates a new action to start a call with data in an unarchiver.
     * @paramLabel call
     * @paramLabel handle
     */
    constructor(call: Foundation.UUID, handle: CallKit.CXHandle);
    /**
     * Creates a new action to start a call with data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The handle of the call recipient.
     */
    handle: CallKit.CXHandle
    /**
     * The identifier for the call recipient.
     */
    contactIdentifier: Swift.String
    /**
     * A Boolean value that indicates whether the call is a video call.
     */
    isVideo: Swift.Bool
    /**
     * Reports the successful execution of the action at the specified time.
     * @paramLabel withDateStarted
     */
    fulfill(withDateStarted: Foundation.Date): void;
}