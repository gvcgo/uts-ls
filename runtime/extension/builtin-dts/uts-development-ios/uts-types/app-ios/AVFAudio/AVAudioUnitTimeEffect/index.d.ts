import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that processes audio in nonreal time.
 */
export class AVAudioUnitTimeEffect extends AVFAudio.AVAudioUnit{
    /**
     * Creates a time effect audio unit with the specified description.
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    /**
     * The bypass state of the audio unit.
     */
    bypass: Swift.Bool
    /**
     * Creates a time effect audio unit with the specified description.
     */
    constructor();
}