import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Defines an audio queue buffer.
 */
export class AudioQueueBuffer{
    /**
     * @paramLabel mAudioDataBytesCapacity
     * @paramLabel mAudioData
     * @paramLabel mAudioDataByteSize
     * @paramLabel mUserData
     * @paramLabel mPacketDescriptionCapacity
     * @paramLabel mPacketDescriptions
     * @paramLabel mPacketDescriptionCount
     */
    constructor(mAudioDataBytesCapacity: Swift.UInt32, mAudioData: Swift.UnsafeMutableRawPointer, mAudioDataByteSize: Swift.UInt32, mUserData: Swift.UnsafeMutableRawPointer, mPacketDescriptionCapacity: Swift.UInt32, mPacketDescriptions: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>, mPacketDescriptionCount: Swift.UInt32);
}