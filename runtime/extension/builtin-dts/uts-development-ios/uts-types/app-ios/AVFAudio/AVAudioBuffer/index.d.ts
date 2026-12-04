import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents a buffer of audio data with a format.
 */
export class AVAudioBuffer extends ObjectiveC.NSObject{
    /**
     * The format of the audio in the buffer.
     */
    format: AVFAudio.AVAudioFormat
    /**
     * The buffer’s underlying audio buffer list.
     */
    audioBufferList: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>
    /**
     * A mutable version of the buffer’s underlying audio buffer list.
     */
    mutableAudioBufferList: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>
    constructor();
}