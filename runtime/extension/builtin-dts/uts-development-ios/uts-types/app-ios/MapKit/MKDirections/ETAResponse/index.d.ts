import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKDirections{
    /**
     * The travel-time information returned by Apple servers. 
     */
    export class ETAResponse extends ObjectiveC.NSObject{
        /**
         * The start point of the route.
         */
        source: MapKit.MKMapItem
        /**
         * The end point of the route.
         */
        destination: MapKit.MKMapItem
        /**
         * The expected travel time in seconds.
         */
        expectedTravelTime: Swift.Double
        /**
         * The expected travel distance, in meters.
         */
        distance: Swift.Double
        /**
         * The expected arrival time. 
         */
        expectedArrivalDate: Foundation.Date
        /**
         * The expected departure time.
         */
        expectedDepartureDate: Foundation.Date
        /**
         * The type of conveyance used to determine the travel time.
         */
        transportType: MapKit.MKDirectionsTransportType
        constructor();
    }
}