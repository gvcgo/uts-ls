import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';

/**
 * Flags that configure the behavior of the 
 and 
 functions.
 */
export class MusicSequenceFileFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    /**
     * Specifies that an existing file should be erased when creating a new file.
     */
    static eraseFile: AudioToolbox.MusicSequenceFileFlags
}