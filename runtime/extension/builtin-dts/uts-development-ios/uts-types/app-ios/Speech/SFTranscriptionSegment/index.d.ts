import * as ObjectiveC from 'ObjectiveC';
import * as Speech from 'Speech';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A discrete part of an entire transcription, as identified by the speech recognizer.
 */
export class SFTranscriptionSegment extends ObjectiveC.NSObject{
    /**
     * The string representation of the utterance in the transcription segment.
     */
    substring: Swift.String
    /**
     * The range information for the transcription segment’s substring, relative to the overall transcription.
     */
    substringRange: Foundation._NSRange
    /**
     * The start time of the segment in the processed audio stream.
     */
    timestamp: Swift.Double
    /**
     * The number of seconds it took for the user to speak the utterance represented by the segment.
     */
    duration: Swift.Double
    /**
     * The level of confidence the speech recognizer has in its recognition of the speech transcribed for the segment.
     */
    confidence: Swift.Float
    /**
     * An array of alternate interpretations of the utterance in the transcription segment.
     */
    alternativeSubstrings: Swift.String[]
    /**
     * An analysis of the transcription segment’s vocal properties.
     */
    voiceAnalytics: Speech.SFVoiceAnalytics
    constructor();
}