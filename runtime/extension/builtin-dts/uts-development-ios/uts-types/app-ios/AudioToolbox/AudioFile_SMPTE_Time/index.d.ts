import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A data structure for describing SMPTE (Society of Motion Picture and Television Engineers) time.
 */
export class AudioFile_SMPTE_Time{
    constructor();
    /**
     * @paramLabel mHours
     * @paramLabel mMinutes
     * @paramLabel mSeconds
     * @paramLabel mFrames
     * @paramLabel mSubFrameSampleOffset
     */
    constructor(mHours: Swift.Int8, mMinutes: Swift.UInt8, mSeconds: Swift.UInt8, mFrames: Swift.UInt8, mSubFrameSampleOffset: Swift.UInt32);
}