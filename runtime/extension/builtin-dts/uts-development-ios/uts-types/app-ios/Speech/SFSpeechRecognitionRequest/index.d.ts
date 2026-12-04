import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Speech from 'Speech';

/**
 * An abstract class that represents a request to recognize speech from an audio source.
 */
export class SFSpeechRecognitionRequest extends ObjectiveC.NSObject{
    /**
     * A value that indicates the type of speech recognition being performed.
     */
    taskHint: Speech.SFSpeechRecognitionTaskHint
    /**
     * A Boolean value that indicates whether you want intermediate results returned for each utterance.
     */
    shouldReportPartialResults: Swift.Bool
    /**
     * An array of phrases that should be recognized, even if they are not in the system vocabulary.
     */
    contextualStrings: Swift.String[]
    /**
     * An identifier string that you use to describe the type of interaction associated with the speech recognition request.
     */
    interactionIdentifier: Swift.String
    /**
     * A Boolean value that determines whether a request must keep its audio data on the device.
     */
    requiresOnDeviceRecognition: Swift.Bool
    /**
     * A Boolean value that indicates whether to add punctuation to speech recognition results.
     */
    addsPunctuation: Swift.Bool
    constructor();
}