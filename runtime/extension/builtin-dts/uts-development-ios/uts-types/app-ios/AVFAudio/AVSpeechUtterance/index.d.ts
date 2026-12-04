import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that encapsulates the text for speech synthesis and parameters that affect the speech.
 */
export class AVSpeechUtterance extends ObjectiveC.NSObject{
    /**
     * Creates a speech utterance with an Speech Synthesis Markup Language (SSML) string.
     * @paramLabel string
     */
    constructor(_string: Swift.String);
    /**
     * Creates a speech utterance with an Speech Synthesis Markup Language (SSML) string.
     * @paramLabel attributedString
     */
    constructor(attributedString: Foundation.NSAttributedString);
    /**
     * Creates a speech utterance with an Speech Synthesis Markup Language (SSML) string.
     * @paramLabel ssmlRepresentation
     */
    constructor(ssmlRepresentation: Swift.String);
    /**
     * The voice the speech synthesizer uses when speaking the utterance.
     */
    voice: AVFAudio.AVSpeechSynthesisVoice
    /**
     * A string that contains the text for speech synthesis.
     */
    speechString: Swift.String
    /**
     * An attributed string that contains the text for speech synthesis.
     */
    attributedSpeechString: Foundation.NSAttributedString
    /**
     * The rate the speech synthesizer uses when speaking the utterance.
     */
    rate: Swift.Float
    /**
     * The baseline pitch the speech synthesizer uses when speaking the utterance.
     */
    pitchMultiplier: Swift.Float
    /**
     * The volume the speech synthesizer uses when speaking the utterance.
     */
    volume: Swift.Float
    /**
     * A Boolean that specifies whether assistive technology settings take precedence over the property values of this utterance.
     */
    prefersAssistiveTechnologySettings: Swift.Bool
    /**
     * The amount of time the speech synthesizer pauses before speaking the utterance.
     */
    preUtteranceDelay: Swift.Double
    /**
     * The amount of time the speech synthesizer pauses after speaking an utterance before handling the next utterance in the queue.
     */
    postUtteranceDelay: Swift.Double
    /**
     * Creates a speech utterance with an Speech Synthesis Markup Language (SSML) string.
     */
    constructor();
}