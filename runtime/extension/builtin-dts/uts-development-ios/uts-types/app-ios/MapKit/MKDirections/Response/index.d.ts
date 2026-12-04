import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';

export namespace MKDirections{
    /**
     * The route information returned by Apple servers in response to one of your requests for directions. 
     */
    export class Response extends ObjectiveC.NSObject{
        /**
         * The start point of the route.
         */
        source: MapKit.MKMapItem
        /**
         * The end point of the route.
         */
        destination: MapKit.MKMapItem
        /**
         * An array of route objects representing the directions between the start and end points.
         */
        routes: MapKit.MKRoute[]
        constructor();
    }
}