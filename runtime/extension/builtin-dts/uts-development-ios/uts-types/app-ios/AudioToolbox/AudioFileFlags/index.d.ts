import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioFileFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static eraseFile: AudioToolbox.AudioFileFlags
    /**
     * Typically, the audio data in a file is page aligned. To make reading the file data as fast as possible, you can use page-aligned data to take advantage of optimized code paths in the file system. However, when space is at a premium, you might want to avoid the additional padding required to attain alignment. To do so, set this flag when calling 
 or 
.
     */
    static dontPageAlignAudioData: AudioToolbox.AudioFileFlags
}