import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Speech from 'Speech';

/**
 * A task object that you use to monitor the speech recognition progress.
 */
export class SFSpeechRecognitionTask extends ObjectiveC.NSObject{
    /**
     * The current state of the speech recognition task.
     */
    state: Speech.SFSpeechRecognitionTaskState
    /**
     * A Boolean value that indicates whether audio input has stopped.
     */
    isFinishing: Swift.Bool
    /**
     * Stops accepting new audio and finishes processing on the audio input that has already been accepted.
     */
    finish(): void;
    /**
     * A Boolean value that indicates whether the speech recognition task was canceled.
     */
    isCancelled: Swift.Bool
    /**
     * Cancels the current speech recognition task.
     */
    cancel(): void;
    /**
     * An error object that specifies the error that occurred during a speech recognition task.
     */
    error: Error
    constructor();
}