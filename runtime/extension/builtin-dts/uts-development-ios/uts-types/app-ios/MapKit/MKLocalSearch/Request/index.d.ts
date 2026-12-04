import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKLocalSearch{
    /**
     * The parameters to use when searching for points of interest on the map.
     */
    export class Request extends ObjectiveC.NSObject{
        /**
         * Initializes and returns a search request based on the specified search completion data.
         */
        constructor();
        /**
         * A string containing the desired search item.
         */
        naturalLanguageQuery: Swift.String
        /**
         * A map region that provides a hint as to where to search.
         */
        region: MapKit.MKCoordinateRegion
        /**
         * The types of items to include in the search results.
         */
        resultTypes: MapKit.MKLocalSearch.ResultType
        /**
         * A filter that lists point of interest categories to include or exclude in search results.
         */
        pointOfInterestFilter: MapKit.MKPointOfInterestFilter
        /**
         * Initializes and returns a search request based on the specified search completion data.
         * @paramLabel completion
         */
        constructor(completion: MapKit.MKLocalSearchCompletion);
    }
}