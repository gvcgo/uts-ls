export * from "./Options"
export * from "./Snapshot"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Dispatch from 'Dispatch';
import * as MapKit from 'MapKit';

/**
 * A utility class for capturing a map and its content into an image.
 */
export class MKMapSnapshotter extends ObjectiveC.NSObject{
    /**
     * Initializes and returns a snapshotter object based on the specified options.
     * @paramLabel options
     */
    constructor(options: MapKit.MKMapSnapshotter.Options);
    /**
     * Submits the request to create a snapshot and executes the resulting block on the specified queue.
     * @paramLabel completionHandler
     */
    start(completionHandler: (param0: [MapKit.MKMapSnapshotter.Snapshot, Error])=> void): void;
    /**
     * Submits the request to create a snapshot and executes the resulting block on the specified queue.
     */
    start(): MapKit.MKMapSnapshotter.Snapshot;
    /**
     * Submits the request to create a snapshot and executes the resulting block on the specified queue.
     * @paramLabel with
     * @paramLabel completionHandler
     */
    start(_with: Dispatch.DispatchQueue, completionHandler: (param0: [MapKit.MKMapSnapshotter.Snapshot, Error])=> void): void;
    /**
     * Submits the request to create a snapshot and executes the resulting block on the specified queue.
     * @paramLabel with
     */
    start(_with: Dispatch.DispatchQueue): MapKit.MKMapSnapshotter.Snapshot;
    /**
     * Cancels the current request to create a snapshot.  
     */
    cancel(): void;
    /**
     * A Boolean value indicating whether the snapshotter is currently generating an image.
     */
    isLoading: Swift.Bool
    /**
     * Initializes and returns a snapshotter object based on the specified options.
     */
    constructor();
}