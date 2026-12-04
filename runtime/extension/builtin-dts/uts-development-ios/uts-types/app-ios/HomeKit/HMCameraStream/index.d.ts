import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';

/**
 * An object that represents a camera's audiovisual stream.
 */
export class HMCameraStream extends HomeKit.HMCameraSource{
    /**
     * The stream's current audio setting.
     */
    audioStreamSetting: HomeKit.HMCameraAudioStreamSetting
    /**
     * @paramLabel _
     */
    setAudioStreamSetting(param1: HomeKit.HMCameraAudioStreamSetting): void;
    /**
     * Updates an audio stream's settings.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateAudioStreamSetting(param1: HomeKit.HMCameraAudioStreamSetting, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates an audio stream's settings.
     * @paramLabel _
     */
    updateAudioStreamSetting(param1: HomeKit.HMCameraAudioStreamSetting): void;
    constructor();
}