import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents an audio buffer that you use for compressed audio formats.
 */
export class AVAudioCompressedBuffer extends AVFAudio.AVAudioBuffer{
    /**
     * Creates a buffer that contains audio data in a compressed state.
     * @paramLabel format
     * @paramLabel packetCapacity
     * @paramLabel maximumPacketSize
     */
    constructor(format: AVFAudio.AVAudioFormat, packetCapacity: Swift.UInt32, maximumPacketSize: Swift.Int);
    /**
     * Creates a buffer that contains audio data in a compressed state.
     * @paramLabel format
     * @paramLabel packetCapacity
     */
    constructor(format: AVFAudio.AVAudioFormat, packetCapacity: Swift.UInt32);
    /**
     * The total number of packets that the buffer can contain.
     */
    packetCapacity: Swift.UInt32
    /**
     * The number of packets currently in the buffer.
     */
    packetCount: Swift.UInt32
    /**
     * The maximum size of a packet, in bytes.
     */
    maximumPacketSize: Swift.Int
    /**
     * The audio buffer’s data bytes.
     */
    data: Swift.UnsafeMutableRawPointer
    /**
     * The number of packets the buffer contains.
     */
    byteCapacity: Swift.UInt32
    /**
     * The number of valid bytes in the buffer.
     */
    byteLength: Swift.UInt32
    /**
     * The buffer’s array of packet descriptions.
     */
    packetDescriptions: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioStreamPacketDescription>
    /**
     * Creates a buffer that contains audio data in a compressed state.
     */
    constructor();
}