import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that represents a voice that’s available for speech synthesis.
 */
export class AVSpeechSynthesisProviderVoice extends ObjectiveC.NSObject{
    /**
     * The localized name of the voice.
     */
    name: Swift.String
    /**
     * The unique identifier for the voice.
     */
    identifier: Swift.String
    /**
     * A list of BCP 47 codes that identify the languages the synthesizer uses.
     */
    primaryLanguages: Swift.String[]
    /**
     * A list of BCP 47 codes that identify the languages a voice supports.
     */
    supportedLanguages: Swift.String[]
    /**
     * The size of the voice package on disk, in bytes.
     */
    voiceSize: Swift.Int64
    /**
     * The version of the voice.
     */
    version: Swift.String
    /**
     * The gender of the voice.
     */
    gender: AVFAudio.AVSpeechSynthesisVoiceGender
    /**
     * The age of the voice, in years.
     */
    age: Swift.Int
    /**
     * Creates a voice with a name, an identifier, and language information.
     * @paramLabel name
     * @paramLabel identifier
     * @paramLabel primaryLanguages
     * @paramLabel supportedLanguages
     */
    constructor(name: Swift.String, identifier: Swift.String, primaryLanguages: Swift.String[], supportedLanguages: Swift.String[]);
    /**
     * Updates the voices your app provides to the system.
     */
    static updateSpeechVoices(): void;
}