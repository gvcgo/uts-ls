import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioPacketDependencyInfoTranslation{
    constructor();
    /**
     * @paramLabel mPacket
     * @paramLabel mIsIndependentlyDecodable
     * @paramLabel mNumberPrerollPackets
     */
    constructor(mPacket: Swift.Int64, mIsIndependentlyDecodable: Swift.UInt32, mNumberPrerollPackets: Swift.UInt32);
}