import * as Swift from 'Swift';
import * as CoreAudio from 'CoreAudio';

export class UnsafeMutableAudioBufferListPointer{
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>);
    /**
     * @paramLabel _
     */
    constructor(param1: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>);
    count: Swift.Int
    unsafePointer: Swift.UnsafePointer<CoreAudioTypes.AudioBufferList>
    unsafeMutablePointer: Swift.UnsafeMutablePointer<CoreAudioTypes.AudioBufferList>
    startIndex: Swift.Int
    endIndex: Swift.Int
}