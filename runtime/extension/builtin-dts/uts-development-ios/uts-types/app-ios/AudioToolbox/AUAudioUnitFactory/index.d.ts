import * as AudioToolbox from 'AudioToolbox';

/**
 * Implement this protocol to create a version 3 audio unit.
 */
export interface AUAudioUnitFactory<AUAudioUnitFactory> extends NSExtensionRequestHandling, NSObjectProtocol{
    /**
     * Creates an instance of an extension’s audio unit.
     * @paramLabel with
     */
    createAudioUnit<AUAudioUnitFactory>(_with: AudioToolbox.AudioComponentDescription): AudioToolbox.AUAudioUnit;
}