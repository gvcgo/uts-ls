import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that builds audio and video output settings dictionaries.
 */
export class AVOutputSettingsAssistant extends ObjectiveC.NSObject{
    /**
     * Returns an array of preset values to use to initialize an output settings assistant.
     */
    static availableOutputSettingsPresets(): AVFoundation.AVOutputSettingsPreset[];
    /**
     * Creates an output setting assistant with a preset configuration.
     * @paramLabel preset
     */
    constructor(preset: AVFoundation.AVOutputSettingsPreset);
    /**
     * An audio settings dictionary.
     */
    audioSettings: 
    /**
     * A video settings dictionary.
     */
    videoSettings: 
    /**
     * A uniform type identifier (UTI) that indicates the type of file to write.
     */
    outputFileType: AVFoundation.AVFileType
    /**
     * The format of the source audio data.
     */
    sourceAudioFormat: CoreMedia.CMFormatDescription
    /**
     * The format of the source video data.
     */
    sourceVideoFormat: CoreMedia.CMFormatDescription
    /**
     * A time value that describes the average frame duration of the video data.
     */
    sourceVideoAverageFrameDuration: CoreMedia.CMTime
    /**
     * A time value that describes the minimum frame duration of the video data.
     */
    sourceVideoMinFrameDuration: CoreMedia.CMTime
}