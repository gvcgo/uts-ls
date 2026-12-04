import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioFileStreamParseFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * Pass this flag to the 
 function to signal a discontinuity in the audio data. 
     */
    static discontinuity: AudioToolbox.AudioFileStreamParseFlags
}