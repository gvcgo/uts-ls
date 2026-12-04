import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';
import * as SoundAnalysis from 'SoundAnalysis';

/**
 * An object you create to analyze a stream of audio data and provide the results to your app.
 */
export class SNAudioStreamAnalyzer extends ObjectiveC.NSObject{
    /**
     * Creates a new audio stream analyzer.
     * @paramLabel format
     */
    constructor(format: AVFAudio.AVAudioFormat);
    /**
     * Adds a new analysis request to the audio stream analyzer.
     * @paramLabel _
     * @paramLabel withObserver
     */
    add(param1: SoundAnalysis.SNRequest, withObserver: SoundAnalysis.SNResultsObserving): void;
    /**
     * Removes an existing request from the audio stream analyzer.
     * @paramLabel _
     */
    remove(param1: SoundAnalysis.SNRequest): void;
    /**
     * Removes all the sound analysis requests from the audio stream analyzer.
     */
    removeAllRequests(): void;
    /**
     * Adds a new audio buffer to the analyzer’s larger stream buffer.
     * @paramLabel _
     * @paramLabel atAudioFramePosition
     */
    analyze(param1: AVFAudio.AVAudioBuffer, atAudioFramePosition: Swift.Int64): void;
    /**
     * Notifies the analyzer when it receives the final audio buffer.
     */
    completeAnalysis(): void;
}