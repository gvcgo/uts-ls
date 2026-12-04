export * from "./Status"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that loops media content using a queue player.
 */
export class AVPlayerLooper extends ObjectiveC.NSObject{
    /**
     * Returns a player looper instance configured to loop the full duration of the specified player item in the queue player.
     * @paramLabel player
     * @paramLabel templateItem
     */
    constructor(player: AVFoundation.AVQueuePlayer, templateItem: AVFoundation.AVPlayerItem);
    /**
     * Returns a player looper instance configured to loop the full duration of the specified player item in the queue player.
     * @paramLabel player
     * @paramLabel templateItem
     * @paramLabel timeRange
     */
    constructor(player: AVFoundation.AVQueuePlayer, templateItem: AVFoundation.AVPlayerItem, timeRange: CoreMedia.CMTimeRange);
    /**
     * A status that indicates the object’s ability to loop playback.
     */
    status: AVFoundation.AVPlayerLooper.Status
    /**
     * An error that describes the reason looping failed.
     */
    error: Error
    /**
     * Disables looping for the player queue.
     */
    disableLooping(): void;
    /**
     * The number of times the object played the media.
     */
    loopCount: Swift.Int
    /**
     * An array containing replicas of the template player item used to accomplish the looping.
     */
    loopingPlayerItems: AVFoundation.AVPlayerItem[]
}