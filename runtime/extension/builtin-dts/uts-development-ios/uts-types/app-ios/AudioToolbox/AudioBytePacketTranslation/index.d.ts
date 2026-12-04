import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A data structure used by the 
 and 
 properties.
 */
export class AudioBytePacketTranslation{
    constructor();
    /**
     * @paramLabel mByte
     * @paramLabel mPacket
     * @paramLabel mByteOffsetInPacket
     * @paramLabel mFlags
     */
    constructor(mByte: Swift.Int64, mPacket: Swift.Int64, mByteOffsetInPacket: Swift.UInt32, mFlags: AudioToolbox.AudioBytePacketTranslationFlags);
}