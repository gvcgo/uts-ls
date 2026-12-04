import * as HomeKit from 'HomeKit';

/**
 * A protocol that gives the delegate updates on the camera stream.
 */
export interface HMCameraStreamControlDelegate<HMCameraStreamControlDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the camera stream has started.
     * @paramLabel _
     */
    cameraStreamControlDidStartStream<HMCameraStreamControlDelegate>(param1: HomeKit.HMCameraStreamControl): void;
    /**
     * Tells the delegate that the camera stream has stopped.
     * @paramLabel _
     * @paramLabel didStopStreamWithError
     */
    cameraStreamControl<HMCameraStreamControlDelegate>(param1: HomeKit.HMCameraStreamControl, didStopStreamWithError: Error): void;
}