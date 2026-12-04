import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Annotates a position in an audio file.
 */
export class AudioFileMarker{
    constructor();
    /**
     * @paramLabel mFramePosition
     * @paramLabel mName
     * @paramLabel mMarkerID
     * @paramLabel mSMPTETime
     * @paramLabel mType
     * @paramLabel mReserved
     * @paramLabel mChannel
     */
    constructor(mFramePosition: Swift.Double, mName: Swift.Unmanaged<CoreFoundation.CFString>, mMarkerID: Swift.Int32, mSMPTETime: AudioToolbox.AudioFile_SMPTE_Time, mType: Swift.UInt32, mReserved: Swift.UInt16, mChannel: Swift.UInt16);
}