import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKLocalSearch{
    /**
     * Options that indicate types of search results.
     */
    export class ResultType{
        /**
         * Create a search result type from the provided value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Value indicating that search result should include addresses.
         */
        static address: MapKit.MKLocalSearch.ResultType
        /**
         * Value indicating that search results should include points of interest.
         */
        static pointOfInterest: MapKit.MKLocalSearch.ResultType
    }
}