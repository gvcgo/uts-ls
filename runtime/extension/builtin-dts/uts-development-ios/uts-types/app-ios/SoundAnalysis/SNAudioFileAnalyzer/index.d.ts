import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SoundAnalysis from 'SoundAnalysis';

/**
 * An analyzer that runs sound classification requests on an audio file.
 */
export class SNAudioFileAnalyzer extends ObjectiveC.NSObject{
    /**
     * Creates a new audio file analyzer.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Adds a new analysis request to the audio file analyzer.
     * @paramLabel _
     * @paramLabel withObserver
     */
    add(param1: SoundAnalysis.SNRequest, withObserver: SoundAnalysis.SNResultsObserving): void;
    /**
     * Removes an existing request from the audio file analyzer.
     * @paramLabel _
     */
    remove(param1: SoundAnalysis.SNRequest): void;
    /**
     * Removes all the sound analysis requests from the audio file analyzer.
     */
    removeAllRequests(): void;
    /**
     * Analyzes the audio file asynchronously.
     */
    analyze(): void;
    /**
     * Analyzes the audio file asynchronously.
     * @paramLabel completionHandler
     */
    analyze(completionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Analyzes the audio file asynchronously.
     */
    analyze(): Swift.Bool;
    /**
     * Cancels all the asynchronous sound analysis requests the analyzer is currently processing.
     */
    cancelAnalysis(): void;
}