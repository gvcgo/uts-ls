import * as MapKit from 'MapKit';

/**
 * Defines the methods for receiving search completion data. 
 */
export interface MKLocalSearchCompleterDelegate<MKLocalSearchCompleterDelegate> extends NSObjectProtocol{
    /**
     * Called when the specified search completer updates its array of search completions. 
     * @paramLabel _
     */
    completerDidUpdateResults<MKLocalSearchCompleterDelegate>(param1: MapKit.MKLocalSearchCompleter): void;
    /**
     * Called when the specified search completer is unable to generate a list of search results.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    completer<MKLocalSearchCompleterDelegate>(param1: MapKit.MKLocalSearchCompleter, didFailWithError: Error): void;
}