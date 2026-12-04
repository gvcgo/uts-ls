import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A structure that defines playback configuration options for an asset.
 */
export class AVAssetPlaybackConfigurationOption{
    /**
     * Creates a configuration option from its raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An option that indicates whether the asset can render stereo video.
     */
    static stereoVideo: AVFoundation.AVAssetPlaybackConfigurationOption
    /**
     * An option that indicates whether the asset can render stereo video and is also in a multiview compression format.
     */
    static stereoMultiviewVideo: AVFoundation.AVAssetPlaybackConfigurationOption
}