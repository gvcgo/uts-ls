/**
 * The state of the task associated with the recognition request.
 */
export enum SFSpeechRecognitionTaskState{
    starting,
    running,
    finishing,
    canceling,
    completed,
}