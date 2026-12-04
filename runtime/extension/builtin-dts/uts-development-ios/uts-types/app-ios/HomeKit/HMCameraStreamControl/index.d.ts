import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An object that can start and stop the camera stream and contains the view into which the stream is rendered.
 */
export class HMCameraStreamControl extends HomeKit.HMCameraControl{
    /**
     * Delegate that receives updates as the camera stream changes.
     */
    delegate: HomeKit.HMCameraStreamControlDelegate
    /**
     * The current state of the camera stream.
     */
    streamState: HomeKit.HMCameraStreamState
    /**
     * The current camera stream.
     */
    cameraStream: HomeKit.HMCameraStream
    /**
     * Starts the camera stream.
     */
    startStream(): void;
    /**
     * Stops the camera stream.
     */
    stopStream(): void;
    constructor();
}