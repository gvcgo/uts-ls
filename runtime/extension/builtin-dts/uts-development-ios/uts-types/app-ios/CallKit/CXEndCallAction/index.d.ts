import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * An encapsulation of the act of ending a call.
 */
export class CXEndCallAction extends CallKit.CXCallAction{
    /**
     * Reports the successful execution of the action at the specified time.
     * @paramLabel withDateEnded
     */
    fulfill(withDateEnded: Foundation.Date): void;
    /**
     * @paramLabel call
     */
    constructor(call: Foundation.UUID);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}