import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An object that controls a camera's audio settings.
 */
export class HMCameraAudioControl extends HomeKit.HMCameraControl{
    mute: HomeKit.HMCharacteristic
    volume: HomeKit.HMCharacteristic
}