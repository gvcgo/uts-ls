import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

export class CVSMPTETimeFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * The full time is valid.
     */
    static valid: CoreVideo.CVSMPTETimeFlags
    /**
     * Time is running.
     */
    static running: CoreVideo.CVSMPTETimeFlags
}