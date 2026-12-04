import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * A camera profile that interacts with an accessory's camera.
 */
export class HMCameraProfile extends HomeKit.HMAccessoryProfile{
    /**
     * Controls the camera stream.
     */
    streamControl: HomeKit.HMCameraStreamControl
    /**
     * Controls the camera's snapshot function.
     */
    snapshotControl: HomeKit.HMCameraSnapshotControl
    /**
     * Controls the settings on the camera.
     */
    settingsControl: HomeKit.HMCameraSettingsControl
    /**
     * Controls the speaker settings on the camera.
     */
    speakerControl: HomeKit.HMCameraAudioControl
    /**
     * Controls the microphone settings on the camera.
     */
    microphoneControl: HomeKit.HMCameraAudioControl
}