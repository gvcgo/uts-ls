import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents an audio buffer you use with PCM audio formats.
 */
export class AVAudioPCMBuffer extends AVFAudio.AVAudioBuffer{
    /**
     * Creates a PCM audio buffer instance without copying samples, for PCM audio data, with a specified buffer list and a deallocator closure.
     * @paramLabel pcmFormat
     * @paramLabel frameCapacity
     */
    constructor(pcmFormat: AVFAudio.AVAudioFormat, frameCapacity: Swift.UInt32);
    /**
     * Creates a PCM audio buffer instance without copying samples, for PCM audio data, with a specified buffer list and a deallocator closure.
     * @paramLabel pcmFormat
     * @paramLabel bufferListNoCopy
     * @paramLabel deallocator
     */
    constructor(pcmFormat: AVFAudio.AVAudioFormat, bufferListNoCopy: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>, deallocator: (param0: (Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>))=> void);
    /**
     * The buffer’s capacity, in audio sample frames.
     */
    frameCapacity: Swift.UInt32
    /**
     * The current number of valid sample frames in the buffer.
     */
    frameLength: Swift.UInt32
    /**
     * The buffer’s number of interleaved channels.
     */
    stride: Swift.Int
    /**
     * The buffer’s audio samples as floating point values.
     */
    floatChannelData: Swift.UnsafePointer<Swift.UnsafeMutablePointer>
    /**
     * The buffer’s 16-bit integer audio samples.
     */
    int16ChannelData: Swift.UnsafePointer<Swift.UnsafeMutablePointer>
    /**
     * The buffer’s 32-bit integer audio samples.
     */
    int32ChannelData: Swift.UnsafePointer<Swift.UnsafeMutablePointer>
    /**
     * Creates a PCM audio buffer instance without copying samples, for PCM audio data, with a specified buffer list and a deallocator closure.
     */
    constructor();
}