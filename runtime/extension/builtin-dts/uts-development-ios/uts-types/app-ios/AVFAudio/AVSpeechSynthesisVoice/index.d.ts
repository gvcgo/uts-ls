import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A distinct voice for use in speech synthesis.
 */
export class AVSpeechSynthesisVoice extends ObjectiveC.NSObject{
    /**
     * Retrieves all available voices on the device.
     */
    static speechVoices(): AVFAudio.AVSpeechSynthesisVoice[];
    /**
     * Returns the language and locale code for the user’s current locale.
     */
    static currentLanguageCode(): Swift.String;
    /**
     * Retrieves a voice for the BCP 47 code language code you specify.
     * @paramLabel language
     */
    constructor(language: Swift.String);
    /**
     * Retrieves a voice for the BCP 47 code language code you specify.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * A BCP 47 code that contains the voice’s language and locale.
     */
    language: Swift.String
    /**
     * The unique identifier of a voice.
     */
    identifier: Swift.String
    /**
     * The name of a voice.
     */
    name: Swift.String
    /**
     * The speech quality of a voice.
     */
    quality: AVFAudio.AVSpeechSynthesisVoiceQuality
    /**
     * The gender for a voice.
     */
    gender: AVFAudio.AVSpeechSynthesisVoiceGender
    /**
     * A dictionary that contains audio file settings.
     */
    audioFileSettings: 
    /**
     * Retrieves a voice for the BCP 47 code language code you specify.
     */
    constructor();
}