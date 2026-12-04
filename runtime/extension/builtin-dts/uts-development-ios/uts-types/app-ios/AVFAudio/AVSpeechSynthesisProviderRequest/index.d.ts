import * as ObjectiveC from 'ObjectiveC';
import * as AVFAudio from 'AVFAudio';
import * as Swift from 'Swift';

/**
 * An object that represents the text to synthesize.
 */
export class AVSpeechSynthesisProviderRequest extends ObjectiveC.NSObject{
    /**
     * The description of the text to synthesize.
     */
    ssmlRepresentation: Swift.String
    /**
     * The voice to use in the speech request.
     */
    voice: AVFAudio.AVSpeechSynthesisProviderVoice
    /**
     * Creates a request with a voice and a description.
     * @paramLabel ssmlRepresentation
     * @paramLabel voice
     */
    constructor(ssmlRepresentation: Swift.String, voice: AVFAudio.AVSpeechSynthesisProviderVoice);
}