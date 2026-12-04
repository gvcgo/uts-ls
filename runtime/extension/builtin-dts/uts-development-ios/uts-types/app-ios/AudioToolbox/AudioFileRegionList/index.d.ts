import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A list of the audio file regions in a file.
 */
export class AudioFileRegionList{
    constructor();
    /**
     * @paramLabel mSMPTE_TimeType
     * @paramLabel mNumberRegions
     * @paramLabel mRegions
     */
    constructor(mSMPTE_TimeType: Swift.UInt32, mNumberRegions: Swift.UInt32, mRegions: (AudioToolbox.AudioFileRegion));
}