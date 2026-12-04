import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKLocalSearchCompleter{
    /**
     * Options that indicate types of search completions.
     */
    export class ResultType{
        /**
         * Creates a direction transport type using a raw unsigned integer value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Value indicating that address completions should be included in results.
         */
        static address: MapKit.MKLocalSearchCompleter.ResultType
        /**
         * Value indicating that point of interest completions should be included in results.
         */
        static pointOfInterest: MapKit.MKLocalSearchCompleter.ResultType
        /**
         * Value indicating that query completions should be included in results.
         */
        static query: MapKit.MKLocalSearchCompleter.ResultType
    }
}