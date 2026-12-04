import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that generates audio output.
 */
export class AVAudioUnitGenerator extends AVFAudio.AVAudioUnit{
    /**
     * Creates a generator audio unit with the specified description.
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    /**
     * The bypass state of the audio unit.
     */
    bypass: Swift.Bool
    /**
     * Creates a generator audio unit with the specified description.
     */
    constructor();
}