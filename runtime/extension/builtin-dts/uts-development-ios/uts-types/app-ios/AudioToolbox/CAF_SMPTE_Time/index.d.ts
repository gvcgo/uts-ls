import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAF_SMPTE_Time{
    constructor();
    /**
     * @paramLabel mHours
     * @paramLabel mMinutes
     * @paramLabel mSeconds
     * @paramLabel mFrames
     * @paramLabel mSubFrameSampleOffset
     */
    constructor(mHours: Swift.Int8, mMinutes: Swift.Int8, mSeconds: Swift.Int8, mFrames: Swift.Int8, mSubFrameSampleOffset: Swift.UInt32);
}