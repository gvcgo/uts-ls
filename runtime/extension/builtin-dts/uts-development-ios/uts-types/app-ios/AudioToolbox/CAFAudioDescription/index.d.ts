import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class CAFAudioDescription{
    constructor();
    /**
     * @paramLabel mSampleRate
     * @paramLabel mFormatID
     * @paramLabel mFormatFlags
     * @paramLabel mBytesPerPacket
     * @paramLabel mFramesPerPacket
     * @paramLabel mChannelsPerFrame
     * @paramLabel mBitsPerChannel
     */
    constructor(mSampleRate: Swift.Double, mFormatID: Swift.UInt32, mFormatFlags: AudioToolbox.CAFFormatFlags, mBytesPerPacket: Swift.UInt32, mFramesPerPacket: Swift.UInt32, mChannelsPerFrame: Swift.UInt32, mBitsPerChannel: Swift.UInt32);
}