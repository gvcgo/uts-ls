import * as Swift from 'Swift';
import * as Speech from 'Speech';

/**
 * A protocol with methods for managing multi-utterance speech recognition requests. 
 */
export interface SFSpeechRecognitionTaskDelegate<SFSpeechRecognitionTaskDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the task first detects speech in the source audio.
     * @paramLabel _
     */
    speechRecognitionDidDetectSpeech<SFSpeechRecognitionTaskDelegate>(param1: Speech.SFSpeechRecognitionTask): void;
    /**
     * Tells the delegate when the recognition of all requested utterances is finished.
     * @paramLabel _
     * @paramLabel didHypothesizeTranscription
     */
    speechRecognitionTask<SFSpeechRecognitionTaskDelegate>(param1: Speech.SFSpeechRecognitionTask, didHypothesizeTranscription: Speech.SFTranscription): void;
    /**
     * Tells the delegate when the recognition of all requested utterances is finished.
     * @paramLabel _
     * @paramLabel didFinishRecognition
     */
    speechRecognitionTask<SFSpeechRecognitionTaskDelegate>(param1: Speech.SFSpeechRecognitionTask, didFinishRecognition: Speech.SFSpeechRecognitionResult): void;
    /**
     * Tells the delegate when the task is no longer accepting new audio input, even if final processing is in progress.
     * @paramLabel _
     */
    speechRecognitionTaskFinishedReadingAudio<SFSpeechRecognitionTaskDelegate>(param1: Speech.SFSpeechRecognitionTask): void;
    /**
     * Tells the delegate that the task has been canceled.
     * @paramLabel _
     */
    speechRecognitionTaskWasCancelled<SFSpeechRecognitionTaskDelegate>(param1: Speech.SFSpeechRecognitionTask): void;
    /**
     * Tells the delegate when the recognition of all requested utterances is finished.
     * @paramLabel _
     * @paramLabel didFinishSuccessfully
     */
    speechRecognitionTask<SFSpeechRecognitionTaskDelegate>(param1: Speech.SFSpeechRecognitionTask, didFinishSuccessfully: Swift.Bool): void;
}