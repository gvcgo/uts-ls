import * as ObjectiveC from 'ObjectiveC';
import * as CallKit from 'CallKit';
import * as Foundation from 'Foundation';

/**
 * An encapsulation of the act of answering an incoming call.
 */
export class CXAnswerCallAction extends CallKit.CXCallAction{
    /**
     * Reports the successful execution of the action at the specified time.
     * @paramLabel withDateConnected
     */
    fulfill(withDateConnected: Foundation.Date): void;
    /**
     * @paramLabel call
     */
    constructor(call: Foundation.UUID);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}