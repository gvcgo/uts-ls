import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A data structure used by the 
 and 
 properties.
 */
export class AudioFramePacketTranslation{
    constructor();
    /**
     * @paramLabel mFrame
     * @paramLabel mPacket
     * @paramLabel mFrameOffsetInPacket
     */
    constructor(mFrame: Swift.Int64, mPacket: Swift.Int64, mFrameOffsetInPacket: Swift.UInt32);
}