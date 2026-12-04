export * from "./Step"

import * as ObjectiveC from 'ObjectiveC';
import * as MapKit from 'MapKit';
import * as Swift from 'Swift';

/**
 * A single route between a requested start and end point. 
 */
export class MKRoute extends ObjectiveC.NSObject{
    /**
     * The name assigned to the route.
     */
    name: Swift.String
    /**
     * An array of advisory notice strings for the route.
     */
    advisoryNotices: Swift.String[]
    /**
     * The route distance in meters.
     */
    distance: Swift.Double
    /**
     * The expected travel time in seconds.
     */
    expectedTravelTime: Swift.Double
    /**
     * The overall route transport type.
     */
    transportType: MapKit.MKDirectionsTransportType
    /**
     * The detailed route geometry.
     */
    polyline: MapKit.MKPolyline
    /**
     * The array of steps that comprise the overall route. 
     */
    steps: MapKit.MKRoute.Step[]
    /**
     * A Boolean value that indicates whether the route has tolls.
     */
    hasTolls: Swift.Bool
    /**
     * A Boolean value that indicates whether the route contains highways.
     */
    hasHighways: Swift.Bool
    constructor();
}