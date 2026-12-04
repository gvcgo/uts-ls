import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFMarkerChunk{
    constructor();
    /**
     * @paramLabel mSMPTE_TimeType
     * @paramLabel mNumberMarkers
     * @paramLabel mMarkers
     */
    constructor(mSMPTE_TimeType: Swift.UInt32, mNumberMarkers: Swift.UInt32, mMarkers: (AudioToolbox.CAFMarker));
}