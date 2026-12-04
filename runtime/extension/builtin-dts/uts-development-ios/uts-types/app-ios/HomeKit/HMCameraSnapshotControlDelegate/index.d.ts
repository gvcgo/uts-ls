import * as HomeKit from 'HomeKit';

/**
 * A set of methods used to observe the camera's snapshot activity.
 */
export interface HMCameraSnapshotControlDelegate<HMCameraSnapshotControlDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the camera has taken a new snapshot.
     * @paramLabel _
     * @paramLabel didTake
     * @paramLabel error
     */
    cameraSnapshotControl<HMCameraSnapshotControlDelegate>(param1: HomeKit.HMCameraSnapshotControl, didTake: HomeKit.HMCameraSnapshot, error: Error): void;
    /**
     * Tells the delegate that the most recent snapshot has been updated.
     * @paramLabel _
     */
    cameraSnapshotControlDidUpdateMostRecentSnapshot<HMCameraSnapshotControlDelegate>(param1: HomeKit.HMCameraSnapshotControl): void;
}