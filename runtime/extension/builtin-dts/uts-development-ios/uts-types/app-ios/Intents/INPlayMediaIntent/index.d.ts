import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INPlayMediaIntent extends Intents.INIntent{
    mediaItems: Intents.INMediaItem[]
    mediaContainer: Intents.INMediaItem
    playbackRepeatMode: Intents.INPlaybackRepeatMode
    playbackQueueLocation: Intents.INPlaybackQueueLocation
    mediaSearch: Intents.INMediaSearch
    constructor();
    /**
     * @paramLabel mediaItems
     * @paramLabel mediaContainer
     * @paramLabel playShuffled
     * @paramLabel playbackRepeatMode
     * @paramLabel resumePlayback
     */
    constructor(mediaItems: Intents.INMediaItem[], mediaContainer: Intents.INMediaItem, playShuffled: Swift.Bool, playbackRepeatMode: Intents.INPlaybackRepeatMode, resumePlayback: Swift.Bool);
    /**
     * @paramLabel mediaItems
     * @paramLabel mediaContainer
     * @paramLabel playShuffled
     * @paramLabel playbackRepeatMode
     * @paramLabel resumePlayback
     * @paramLabel playbackQueueLocation
     * @paramLabel playbackSpeed
     * @paramLabel mediaSearch
     */
    constructor(mediaItems: Intents.INMediaItem[], mediaContainer: Intents.INMediaItem, playShuffled: Swift.Bool, playbackRepeatMode: Intents.INPlaybackRepeatMode, resumePlayback: Swift.Bool, playbackQueueLocation: Intents.INPlaybackQueueLocation, playbackSpeed: Swift.Double, mediaSearch: Intents.INMediaSearch);
    playShuffled: Swift.Bool
    resumePlayback: Swift.Bool
    playbackSpeed: Swift.Double
}