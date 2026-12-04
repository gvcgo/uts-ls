import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFRegion{
    constructor();
    /**
     * @paramLabel mRegionID
     * @paramLabel mFlags
     * @paramLabel mNumberMarkers
     * @paramLabel mMarkers
     */
    constructor(mRegionID: Swift.UInt32, mFlags: AudioToolbox.CAFRegionFlags, mNumberMarkers: Swift.UInt32, mMarkers: (AudioToolbox.CAFMarker));
}