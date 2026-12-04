import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * An audio file region specifies a segment of audio data.
 */
export class AudioFileRegion{
    /**
     * @paramLabel mRegionID
     * @paramLabel mName
     * @paramLabel mFlags
     * @paramLabel mNumberMarkers
     * @paramLabel mMarkers
     */
    constructor(mRegionID: Swift.UInt32, mName: Swift.Unmanaged<CoreFoundation.CFString>, mFlags: AudioToolbox.AudioFileRegionFlags, mNumberMarkers: Swift.UInt32, mMarkers: (AudioToolbox.AudioFileMarker));
}