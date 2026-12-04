import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A list of markers associated with an audio file, including their SMPTE time type, the number of markers, and the markers themselves. 
 */
export class AudioFileMarkerList{
    constructor();
    /**
     * @paramLabel mSMPTE_TimeType
     * @paramLabel mNumberMarkers
     * @paramLabel mMarkers
     */
    constructor(mSMPTE_TimeType: Swift.UInt32, mNumberMarkers: Swift.UInt32, mMarkers: (AudioToolbox.AudioFileMarker));
}