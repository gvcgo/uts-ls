import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFInstrumentChunk{
    constructor();
    /**
     * @paramLabel mBaseNote
     * @paramLabel mMIDILowNote
     * @paramLabel mMIDIHighNote
     * @paramLabel mMIDILowVelocity
     * @paramLabel mMIDIHighVelocity
     * @paramLabel mdBGain
     * @paramLabel mStartRegionID
     * @paramLabel mSustainRegionID
     * @paramLabel mReleaseRegionID
     * @paramLabel mInstrumentID
     */
    constructor(mBaseNote: Swift.Float, mMIDILowNote: Swift.UInt8, mMIDIHighNote: Swift.UInt8, mMIDILowVelocity: Swift.UInt8, mMIDIHighVelocity: Swift.UInt8, mdBGain: Swift.Float, mStartRegionID: Swift.UInt32, mSustainRegionID: Swift.UInt32, mReleaseRegionID: Swift.UInt32, mInstrumentID: Swift.UInt32);
}