import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An object that represents the ability to control a camera's settings.
 */
export class HMCameraSettingsControl extends HomeKit.HMCameraControl{
    /**
     * Characteristic corresponding to the camera's night vision setting.
     */
    nightVision: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to the camera's current horizontal tilt setting.
     */
    currentHorizontalTilt: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to adjusting the camera's horizontal tilt setting.
     */
    targetHorizontalTilt: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to the camera's current vertical tilt setting.
     */
    currentVerticalTilt: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to adjusting the camera's vertical tilt setting.
     */
    targetVerticalTilt: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to the camera's optical zoom setting.
     */
    opticalZoom: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to the camera's digital zoom setting.
     */
    digitalZoom: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to the camera's image rotation setting.
     */
    imageRotation: HomeKit.HMCharacteristic
    /**
     * Characteristic corresponding to the camera's image mirroring setting.
     */
    imageMirroring: HomeKit.HMCharacteristic
}