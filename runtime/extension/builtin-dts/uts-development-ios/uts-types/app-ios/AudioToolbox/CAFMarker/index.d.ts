import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFMarker{
    constructor();
    /**
     * @paramLabel mType
     * @paramLabel mFramePosition
     * @paramLabel mMarkerID
     * @paramLabel mSMPTETime
     * @paramLabel mChannel
     */
    constructor(mType: Swift.UInt32, mFramePosition: Swift.Double, mMarkerID: Swift.UInt32, mSMPTETime: AudioToolbox.CAF_SMPTE_Time, mChannel: Swift.UInt32);
}