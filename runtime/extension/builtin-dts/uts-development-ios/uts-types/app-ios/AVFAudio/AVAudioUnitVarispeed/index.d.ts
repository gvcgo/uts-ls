import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that allows control of the playback rate.
 */
export class AVAudioUnitVarispeed extends AVFAudio.AVAudioUnitTimeEffect{
    /**
     * The audio playback rate.
     */
    rate: Swift.Float
    /**
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    constructor();
}