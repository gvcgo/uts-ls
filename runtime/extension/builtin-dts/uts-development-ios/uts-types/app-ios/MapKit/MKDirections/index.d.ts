export * from "./Request"
export * from "./RoutePreference"
export * from "./ETAResponse"
export * from "./Response"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A utility object that computes directions and travel-time information based on the route information you provide.  
 */
export class MKDirections extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a directions object using the specified request.
     * @paramLabel request
     */
    constructor(request: MapKit.MKDirections.Request);
    /**
     * Begins calculating the requested route information asynchronously.
     * @paramLabel completionHandler
     */
    calculate(completionHandler: (param0: [MapKit.MKDirections.Response, Error])=> void): void;
    /**
     * Begins calculating the requested route information asynchronously.
     */
    calculate(): MapKit.MKDirections.Response;
    /**
     * Begins calculating the requested travel-time information asynchronously.
     * @paramLabel completionHandler
     */
    calculateETA(completionHandler: (param0: [MapKit.MKDirections.ETAResponse, Error])=> void): void;
    /**
     * Begins calculating the requested travel-time information asynchronously.
     */
    calculateETA(): MapKit.MKDirections.ETAResponse;
    /**
     * Cancels a pending request.
     */
    cancel(): void;
    /**
     * A Boolean value indicating whether a request is currently in process.
     */
    isCalculating: Swift.Bool
    /**
     * Initializes and returns a directions object using the specified request.
     */
    constructor();
}