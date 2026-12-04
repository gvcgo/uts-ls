import * as ObjectiveC from 'ObjectiveC';
import * as Speech from 'Speech';
import * as Swift from 'Swift';

/**
 * A textual representation of the given speech it its entirety, as recognized by the speech recognizer.
 */
export class SFTranscription extends ObjectiveC.NSObject{
    /**
     * The entire transcription of utterances, formatted into a single, user-displayable string.
     */
    formattedString: Swift.String
    /**
     * An array of transcription segments that represent the parts of the transcription, as identified by the speech recognizer.
     */
    segments: Speech.SFTranscriptionSegment[]
    /**
     * The number of words spoken per minute.
     */
    speakingRate: Swift.Double
    /**
     * The average pause duration between words, measured in seconds.
     */
    averagePauseDuration: Swift.Double
    constructor();
}