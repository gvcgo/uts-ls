import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFChunkHeader{
    constructor();
    /**
     * @paramLabel mChunkType
     * @paramLabel mChunkSize
     */
    constructor(mChunkType: Swift.UInt32, mChunkSize: Swift.Int64);
}