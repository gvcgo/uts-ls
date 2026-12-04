import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that you configure with one or more instrument samples, based on Apple’s Sampler audio unit.
 */
export class AVAudioUnitSampler extends AVFAudio.AVAudioUnitMIDIInstrument{
    /**
     * Loads a specific instrument from the specified soundbank.
     * @paramLabel at
     * @paramLabel program
     * @paramLabel bankMSB
     * @paramLabel bankLSB
     */
    loadSoundBankInstrument(at: Foundation.URL, program: Swift.UInt8, bankMSB: Swift.UInt8, bankLSB: Swift.UInt8): void;
    /**
     * Configures the sampler with the specified instrument file.
     * @paramLabel at
     */
    loadInstrument(at: Foundation.URL): void;
    /**
     * Configures the sampler by loading the specified audio files.
     * @paramLabel at
     */
    loadAudioFiles(at: Foundation.URL[]): void;
    /**
     * An adjustment for the stereo panning of all the played notes.
     */
    stereoPan: Swift.Float
    /**
     * An adjustment for the gain of all the played notes, in decibels.
     */
    overallGain: Swift.Float
    /**
     * An adjustment for the gain of all the played notes, in decibels.
     */
    masterGain: Swift.Float
    /**
     * An adjustment for the tuning of all the played notes.
     */
    globalTuning: Swift.Float
    /**
     * @paramLabel audioComponentDescription
     */
    constructor(audioComponentDescription: AudioToolbox.AudioComponentDescription);
    constructor();
}