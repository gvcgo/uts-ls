import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines preset configurations for an output settings assistant.
 */
export class AVOutputSettingsPreset{
    /**
     * Creates a preset with a string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * A preset for H.264 video at 640 by 480 pixels.
     */
    static preset640x480: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for H.264 video at 960 by 540 pixels.
     */
    static preset960x540: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for H.264 video at 1280 by 720 pixels.
     */
    static preset1280x720: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for H.264 video at 1920 by 1080 pixels.
     */
    static preset1920x1080: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for H.264 video at 3840 by 2160 pixels.
     */
    static preset3840x2160: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for HEVC video at 1920 by 1080 pixels.
     */
    static hevc1920x1080: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for HEVC with Alpha video at 1920 by 1080 pixels.
     */
    static hevc1920x1080WithAlpha: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for HEVC video at 3840 by 2160 pixels.
     */
    static hevc3840x2160: AVFoundation.AVOutputSettingsPreset
    /**
     * A preset for HEVC with Alpha video at 3840 by 2160 pixels.
     */
    static hevc3840x2160WithAlpha: AVFoundation.AVOutputSettingsPreset
}