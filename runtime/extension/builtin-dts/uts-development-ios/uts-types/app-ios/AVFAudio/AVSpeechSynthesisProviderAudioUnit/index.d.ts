import * as ObjectiveC from 'ObjectiveC';
import * as AudioToolbox from 'AudioToolbox';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that generates speech from text.
 */
export class AVSpeechSynthesisProviderAudioUnit extends AudioToolbox.AUAudioUnit{
    /**
     * Returns the voices that are ready for synthesis.
     */
    speechVoices: AVFAudio.AVSpeechSynthesisProviderVoice[]
    /**
     * A block the system uses to provide metadata for a speech request.
     */
    speechSynthesisOutputMetadataBlock: (param0: [AVFAudio.AVSpeechSynthesisMarker[], AVFAudio.AVSpeechSynthesisProviderRequest])=> void
    /**
     * Sends a new speech request to the system for synthesis.
     * @paramLabel _
     */
    synthesizeSpeechRequest(param1: AVFAudio.AVSpeechSynthesisProviderRequest): void;
    /**
     * Informs the audio unit to discard the speech request.
     */
    cancelSpeechRequest(): void;
    /**
     * @paramLabel componentDescription
     * @paramLabel options
     */
    constructor(componentDescription: AudioToolbox.AudioComponentDescription, options: AudioToolbox.AudioComponentInstantiationOptions);
    /**
     * @paramLabel componentDescription
     */
    constructor(componentDescription: AudioToolbox.AudioComponentDescription);
}