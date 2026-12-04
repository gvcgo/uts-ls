import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

export namespace MKDirections{
    /**
     * The start and end points of a route, along with the planned mode of transportation.  
     */
    export class Request extends ObjectiveC.NSObject{
        /**
         * The starting point for routing directions.
         */
        source: MapKit.MKMapItem
        /**
         * The end point for routing directions
         */
        destination: MapKit.MKMapItem
        /**
         * Initializes and returns a directions request object using the specified URL.
         */
        constructor();
        /**
         * The type of conveyance to which the directions should apply. 
         */
        transportType: MapKit.MKDirectionsTransportType
        /**
         * A Boolean indicating whether your app wants multiple routes when they are available.
         */
        requestsAlternateRoutes: Swift.Bool
        /**
         * The departure date for the trip.
         */
        departureDate: Foundation.Date
        /**
         * The arrival date for the trip.
         */
        arrivalDate: Foundation.Date
        /**
         * The value that indicates whether the framework should avoid routes that have tolls when providing directions.
         */
        tollPreference: MapKit.MKDirections.RoutePreference
        /**
         * The value that indicates whether the framework should use or avoid highways when providing directions.
         */
        highwayPreference: MapKit.MKDirections.RoutePreference
        /**
         * Initializes and returns a directions request object using the specified URL.
         * @paramLabel contentsOf
         */
        constructor(contentsOf: Foundation.URL);
        /**
         * Returns a Boolean indicating whether the specified URL contains a directions request.
         * @paramLabel _
         */
        static isDirectionsRequest(param1: Foundation.URL): Swift.Bool;
    }
}