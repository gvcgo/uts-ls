import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents the presentation state of an asset track during playback.
 */
export class AVPlayerItemTrack extends ObjectiveC.NSObject{
    /**
     * An asset track that provides the media for the player item track.
     */
    assetTrack: AVFoundation.AVAssetTrack
    /**
     * A Boolean value that indicates whether the player item presents the track’s media during playback.
     */
    isEnabled: Swift.Bool
    /**
     * The current frame rate of the video track as it plays.
     */
    currentVideoFrameRate: Swift.Float
    constructor();
}