import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';
import * as AudioToolbox from 'AudioToolbox';

/**
 * A subclass of the audio node class that, processes audio either in real time or nonreal time, depending on the type of the audio unit.
 */
export class AVAudioUnit extends AVFAudio.AVAudioNode{
    /**
     * Creates an instance of an audio unit component asynchronously and wraps it in an audio unit class.
     * @paramLabel with
     * @paramLabel options
     * @paramLabel completionHandler
     */
    static instantiate(_with: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions, completionHandler: (param0: [AVFAudio.AVAudioUnit, Error])=> void): void;
    /**
     * Creates an instance of an audio unit component asynchronously and wraps it in an audio unit class.
     * @paramLabel with
     * @paramLabel options
     */
    static instantiate(_with: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions): AVFAudio.AVAudioUnit;
    /**
     * Loads an audio unit using a specified preset.
     * @paramLabel at
     */
    loadPreset(at: Foundation.URL): void;
    /**
     * The audio component description that represents the underlying Core Audio audio unit.
     */
    audioComponentDescription: AudioToolbox.AudioComponentDescription
    /**
     * The underlying Core Audio audio unit.
     */
    audioUnit: Swift.OpaquePointer
    /**
     * The audio unit class wrapping or underlying the implementation’s audio unit.
     */
    auAudioUnit: AudioToolbox.AUAudioUnit
    /**
     * The name of the audio unit.
     */
    name: Swift.String
    /**
     * The name of the manufacturer of the audio unit.
     */
    manufacturerName: Swift.String
    /**
     * The version number of the audio unit.
     */
    version: Swift.Int
    constructor();
}