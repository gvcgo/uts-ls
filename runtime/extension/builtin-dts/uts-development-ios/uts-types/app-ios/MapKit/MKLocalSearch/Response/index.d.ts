import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

export namespace MKLocalSearch{
    /**
     * The results from a map-based search.
     */
    export class Response extends ObjectiveC.NSObject{
        /**
         * An array of map items representing the search results.
         */
        mapItems: MapKit.MKMapItem[]
        /**
         * The map region that encloses the returned search results.
         */
        boundingRegion: MapKit.MKCoordinateRegion
        constructor();
    }
}