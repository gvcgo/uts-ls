import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFRegionChunk{
    constructor();
    /**
     * @paramLabel mSMPTE_TimeType
     * @paramLabel mNumberRegions
     * @paramLabel mRegions
     */
    constructor(mSMPTE_TimeType: Swift.UInt32, mNumberRegions: Swift.UInt32, mRegions: (AudioToolbox.CAFRegion));
}