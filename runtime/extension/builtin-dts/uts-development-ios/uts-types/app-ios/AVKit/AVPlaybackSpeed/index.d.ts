import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVKit from 'AVKit';

/**
 * An object that represents a user-selectable playback speed in a playback user interface.
 */
export class AVPlaybackSpeed extends ObjectiveC.NSObject{
    /**
     * A list of playback speeds the system uses by default.
     */
    static systemDefaultSpeeds: AVKit.AVPlaybackSpeed[]
    /**
     * Creates a playback speed with a rate and localized name.
     * @paramLabel rate
     * @paramLabel localizedName
     */
    constructor(rate: Swift.Float, localizedName: Swift.String);
    /**
     * The playback rate to use when you select this speed.
     */
    rate: Swift.Float
    /**
     * A localized name for a speed that’s suitable for display in a user interface.
     */
    localizedName: Swift.String
    /**
     * A localized numeric name for a speed that’s suitable for display in a user interface.
     */
    localizedNumericName: Swift.String
}