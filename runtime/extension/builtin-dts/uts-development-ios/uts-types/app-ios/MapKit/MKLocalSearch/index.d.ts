export * from "./Request"
export * from "./ResultType"
export * from "./Response"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A utility object for initiating map-based searches and processing the results. 
 */
export class MKLocalSearch extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a search object configured to fetch points of interest.
     * @paramLabel request
     */
    constructor(request: MapKit.MKLocalSearch.Request);
    /**
     * Initializes and returns a search object configured to fetch points of interest.
     * @paramLabel request
     */
    constructor(request: MapKit.MKLocalPointsOfInterestRequest);
    /**
     * Starts the search and delivers the results to the specified completion handler.
     * @paramLabel completionHandler
     */
    start(completionHandler: (param0: [MapKit.MKLocalSearch.Response, Error])=> void): void;
    /**
     * Starts the search and delivers the results to the specified completion handler.
     */
    start(): MapKit.MKLocalSearch.Response;
    /**
     * Cancels an in-progress search operation.
     */
    cancel(): void;
    /**
     * A Boolean indicating whether the search is currently in progress.
     */
    isSearching: Swift.Bool
    /**
     * Initializes and returns a search object configured to fetch points of interest.
     */
    constructor();
}