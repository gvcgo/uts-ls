import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFOverviewChunk{
    constructor();
    /**
     * @paramLabel mEditCount
     * @paramLabel mNumFramesPerOVWSample
     * @paramLabel mData
     */
    constructor(mEditCount: Swift.UInt32, mNumFramesPerOVWSample: Swift.UInt32, mData: (AudioToolbox.CAFOverviewSample));
}