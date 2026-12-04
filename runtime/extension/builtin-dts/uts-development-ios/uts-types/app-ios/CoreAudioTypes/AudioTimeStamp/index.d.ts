import * as Swift from 'Swift';
import * as CoreAudioTypes from 'CoreAudioTypes';

/**
 * A structure that represents a timestamp value.
 */
export class AudioTimeStamp{
    /**
     * Creates an audio time stamp.
     */
    constructor();
    /**
     * Creates an audio time stamp.
     * @paramLabel mSampleTime
     * @paramLabel mHostTime
     * @paramLabel mRateScalar
     * @paramLabel mWordClockTime
     * @paramLabel mSMPTETime
     * @paramLabel mFlags
     * @paramLabel mReserved
     */
    constructor(mSampleTime: Swift.Double, mHostTime: Swift.UInt64, mRateScalar: Swift.Double, mWordClockTime: Swift.UInt64, mSMPTETime: CoreAudioTypes.SMPTETime, mFlags: CoreAudioTypes.AudioTimeStampFlags, mReserved: Swift.UInt32);
}