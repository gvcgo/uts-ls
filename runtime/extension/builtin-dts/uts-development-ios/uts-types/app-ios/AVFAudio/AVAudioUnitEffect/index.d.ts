import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that processes audio in real time.
 */
export class AVAudioUnitEffect extends AVFAudio.AVAudioUnit{
    /**
     * Creates an audio unit effect object with the specified description.
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    /**
     * The bypass state of the audio unit.
     */
    bypass: Swift.Bool
    /**
     * Creates an audio unit effect object with the specified description.
     */
    constructor();
}