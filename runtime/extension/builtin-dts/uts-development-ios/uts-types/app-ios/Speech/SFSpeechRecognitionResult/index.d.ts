import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Speech from 'Speech';

/**
 * An object that contains the partial or final results of a speech recognition request.
 */
export class SFSpeechRecognitionResult extends ObjectiveC.NSObject{
    /**
     * The transcription with the highest confidence level.
     */
    bestTranscription: Speech.SFTranscription
    /**
     * An array of potential transcriptions, sorted in descending order of confidence.
     */
    transcriptions: Speech.SFTranscription[]
    /**
     * A Boolean value that indicates whether speech recognition is complete and whether the transcriptions are final.
     */
    isFinal: Swift.Bool
    /**
     * An object that contains the metadata results for a speech recognition request.
     */
    speechRecognitionMetadata: Speech.SFSpeechRecognitionMetadata
    constructor();
}