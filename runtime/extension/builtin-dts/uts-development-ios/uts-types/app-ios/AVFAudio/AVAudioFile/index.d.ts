import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that represents an audio file that the system can open for reading or writing.
 */
export class AVAudioFile extends ObjectiveC.NSObject{
    /**
     * Opens a file for writing using a specified processing format and settings.
     * @paramLabel forReading
     */
    constructor(forReading: Foundation.URL);
    /**
     * Opens a file for writing using a specified processing format and settings.
     * @paramLabel forReading
     * @paramLabel commonFormat
     * @paramLabel interleaved
     */
    constructor(forReading: Foundation.URL, commonFormat: AVFAudio.AVAudioCommonFormat, interleaved: Swift.Bool);
    /**
     * Opens a file for writing using a specified processing format and settings.
     * @paramLabel forWriting
     * @paramLabel settings
     */
    constructor(forWriting: Foundation.URL, settings: );
    /**
     * Opens a file for writing using a specified processing format and settings.
     * @paramLabel forWriting
     * @paramLabel settings
     * @paramLabel commonFormat
     * @paramLabel interleaved
     */
    constructor(forWriting: Foundation.URL, settings: , commonFormat: AVFAudio.AVAudioCommonFormat, interleaved: Swift.Bool);
    /**
     * Reads a portion of an audio buffer using the number of frames you specify.
     * @paramLabel into
     */
    read(into: AVFAudio.AVAudioPCMBuffer): void;
    /**
     * Reads a portion of an audio buffer using the number of frames you specify.
     * @paramLabel into
     * @paramLabel frameCount
     */
    read(into: AVFAudio.AVAudioPCMBuffer, frameCount: Swift.UInt32): void;
    /**
     * Writes an audio buffer sequentially.
     * @paramLabel from
     */
    write(from: AVFAudio.AVAudioPCMBuffer): void;
    /**
     * The location of the audio file.
     */
    url: Foundation.URL
    /**
     * The on-disk format of the file.
     */
    fileFormat: AVFAudio.AVAudioFormat
    /**
     * The processing format of the file.
     */
    processingFormat: AVFAudio.AVAudioFormat
    /**
     * The number of sample frames in the file.
     */
    length: Swift.Int64
    /**
     * The position in the file where the next read or write operation occurs.
     */
    framePosition: Swift.Int64
    /**
     * Opens a file for writing using a specified processing format and settings.
     */
    constructor();
}