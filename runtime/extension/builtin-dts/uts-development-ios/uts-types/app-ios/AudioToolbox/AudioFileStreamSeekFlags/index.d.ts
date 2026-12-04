import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

export class AudioFileStreamSeekFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * This flag is returned by the 
 function if the byte offset is only an estimate.
     */
    static offsetIsEstimated: AudioToolbox.AudioFileStreamSeekFlags
}