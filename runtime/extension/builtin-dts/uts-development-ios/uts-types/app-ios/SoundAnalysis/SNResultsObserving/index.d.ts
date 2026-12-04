import * as SoundAnalysis from 'SoundAnalysis';

/**
 * The interface your app implements to receive the results of an analysis request.
 */
export interface SNResultsObserving<SNResultsObserving> extends NSObjectProtocol{
    /**
     * Provides any errors that occur during processing of the request.
     * @paramLabel _
     * @paramLabel didProduce
     */
    request<SNResultsObserving>(param1: SoundAnalysis.SNRequest, didProduce: SoundAnalysis.SNResult): void;
    /**
     * Provides any errors that occur during processing of the request.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    request<SNResultsObserving>(param1: SoundAnalysis.SNRequest, didFailWithError: Error): void;
    /**
     * Notifies your app when the analysis request completes normally.
     * @paramLabel _
     */
    requestDidComplete<SNResultsObserving>(param1: SoundAnalysis.SNRequest): void;
}