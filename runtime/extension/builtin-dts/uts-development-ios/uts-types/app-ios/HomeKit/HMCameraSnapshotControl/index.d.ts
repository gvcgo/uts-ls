import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An object that can take an image snapshot from a camera.
 */
export class HMCameraSnapshotControl extends HomeKit.HMCameraControl{
    /**
     * Delegate that receives updates as the camera takes snapshots.
     */
    delegate: HomeKit.HMCameraSnapshotControlDelegate
    /**
     * The camera's most recent snapshot.
     */
    mostRecentSnapshot: HomeKit.HMCameraSnapshot
    /**
     * Takes an image snapshot.
     */
    takeSnapshot(): void;
    constructor();
}