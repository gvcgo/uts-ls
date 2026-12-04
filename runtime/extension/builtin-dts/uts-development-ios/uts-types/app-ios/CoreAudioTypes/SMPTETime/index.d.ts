import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that defines a SMPTE time value.
 */
export class SMPTETime{
    constructor();
    /**
     * @paramLabel mSubframes
     * @paramLabel mSubframeDivisor
     * @paramLabel mCounter
     * @paramLabel mType
     * @paramLabel mFlags
     * @paramLabel mHours
     * @paramLabel mMinutes
     * @paramLabel mSeconds
     * @paramLabel mFrames
     */
    constructor(mSubframes: Swift.Int16, mSubframeDivisor: Swift.Int16, mCounter: Swift.UInt32, mType: CoreAudioTypes.SMPTETimeType, mFlags: CoreAudioTypes.SMPTETimeFlags, mHours: Swift.Int16, mMinutes: Swift.Int16, mSeconds: Swift.Int16, mFrames: Swift.Int16);
}