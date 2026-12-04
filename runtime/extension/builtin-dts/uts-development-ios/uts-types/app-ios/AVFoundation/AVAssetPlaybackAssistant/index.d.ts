import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that provides playback information for an asset.
 */
export class AVAssetPlaybackAssistant extends ObjectiveC.NSObject{
    /**
     * Creates a playback assistant to inspect the specified asset.
     * @paramLabel asset
     */
    constructor(asset: AVFoundation.AVAsset);
    /**
     * Loads playback configuration options for an asset.
     * @paramLabel completionHandler
     */
    loadPlaybackConfigurationOptions(completionHandler: (param0: (AVFoundation.AVAssetPlaybackConfigurationOption[]))=> void): void;
    playbackConfigurationOptions: AVFoundation.AVAssetPlaybackConfigurationOption[]
}