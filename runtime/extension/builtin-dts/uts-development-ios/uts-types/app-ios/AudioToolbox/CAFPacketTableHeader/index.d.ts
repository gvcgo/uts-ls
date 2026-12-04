import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFPacketTableHeader{
    constructor();
    /**
     * @paramLabel mNumberPackets
     * @paramLabel mNumberValidFrames
     * @paramLabel mPrimingFrames
     * @paramLabel mRemainderFrames
     * @paramLabel mPacketDescriptions
     */
    constructor(mNumberPackets: Swift.Int64, mNumberValidFrames: Swift.Int64, mPrimingFrames: Swift.Int32, mRemainderFrames: Swift.Int32, mPacketDescriptions: (Swift.UInt8));
}