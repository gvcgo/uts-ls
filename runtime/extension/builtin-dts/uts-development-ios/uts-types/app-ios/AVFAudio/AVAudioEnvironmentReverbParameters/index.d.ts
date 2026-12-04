import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * A class that encapsulates the parameters that you use to control the reverb of the environment node class.
 */
export class AVAudioEnvironmentReverbParameters extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether reverberation is in an enabled state.
     */
    enable: Swift.Bool
    /**
     * Controls the amount of reverb, in decibels.
     */
    level: Swift.Float
    /**
     * A filter that the system applies to the output.
     */
    filterParameters: AVFAudio.AVAudioUnitEQFilterParameters
    /**
     * Loads one of the reverbs factory presets.
     * @paramLabel _
     */
    loadFactoryReverbPreset(param1: AVFAudio.AVAudioUnitReverbPreset): void;
}