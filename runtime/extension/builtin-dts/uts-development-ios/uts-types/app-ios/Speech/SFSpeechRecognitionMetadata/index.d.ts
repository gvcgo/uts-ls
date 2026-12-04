import * as ObjectiveC from 'ObjectiveC';
import * as Speech from 'Speech';
import * as Swift from 'Swift';

/**
 * The metadata of speech in the audio of a speech recognition request.
 */
export class SFSpeechRecognitionMetadata extends ObjectiveC.NSObject{
    /**
     * The number of words spoken per minute.
     */
    speakingRate: Swift.Double
    /**
     * The average pause duration between words, measured in seconds. 
     */
    averagePauseDuration: Swift.Double
    /**
     * The start timestamp of speech in the audio.
     */
    speechStartTimestamp: Swift.Double
    /**
     * The duration in seconds of speech in the audio.
     */
    speechDuration: Swift.Double
    /**
     * An analysis of the transcription segment’s vocal properties.
     */
    voiceAnalytics: Speech.SFVoiceAnalytics
    constructor();
}