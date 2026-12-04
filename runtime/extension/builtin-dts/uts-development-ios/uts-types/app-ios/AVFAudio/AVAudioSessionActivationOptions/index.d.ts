import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * Constants that describe the options to pass when activating the audio session.
 */
export class AVAudioSessionActivationOptions{
    /**
     * Creates a new instance with the raw value you specify.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
}