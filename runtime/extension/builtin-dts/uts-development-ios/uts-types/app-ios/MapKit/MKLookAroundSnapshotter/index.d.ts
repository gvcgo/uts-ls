export * from "./Options"
export * from "./Snapshot"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MapKit from 'MapKit';

/**
 * A utility class that you use to create a static image from a LookAround scene.
 */
export class MKLookAroundSnapshotter extends ObjectiveC.NSObject{
    /**
     * Create a new snapshotter object with the scene and options you specify.
     * @paramLabel scene
     * @paramLabel options
     */
    constructor(scene: MapKit.MKLookAroundScene, options: MapKit.MKLookAroundSnapshotter.Options);
    /**
     * Requests a new snapshot and calls the completion handler you provide.
     * @paramLabel _
     */
    getSnapshotWithCompletionHandler(param1: (param0: [MapKit.MKLookAroundSnapshotter.Snapshot, Error])=> void): void;
    snapshot: MapKit.MKLookAroundSnapshotter.Snapshot
    /**
     * Cancels an in-progress snapshot request.
     */
    cancel(): void;
    /**
     * A Boolean value that indicates whether the snapshot request is loading.
     */
    isLoading: Swift.Bool
}