import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object containing the information for a displayed media item.
 */
export class MPContentItem extends ObjectiveC.NSObject{
    /**
     * Sets the identifier for a media item.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * The unique identifier for the media item.
     */
    identifier: Swift.String
    /**
     * The public name of the media item.
     */
    title: Swift.String
    /**
     * A secondary designator for the media item.
     */
    subtitle: Swift.String
    /**
     * A single image that is associated with the media item.
     */
    artwork: MediaPlayer.MPMediaItemArtwork
    /**
     * The amount of content that has been played for the media item.
     */
    playbackProgress: Swift.Float
    /**
     * A Boolean value indicating whether the content item is streaming content.
     */
    isStreamingContent: Swift.Bool
    /**
     * A Boolean value that indicates whether the media item contains explicit content.
     */
    isExplicitContent: Swift.Bool
    /**
     * A Boolean value that indicates whether a media item is container of other items.
     */
    isContainer: Swift.Bool
    /**
     * Determines if a media item is able to be played.
     */
    isPlayable: Swift.Bool
    /**
     * Sets the identifier for a media item.
     */
    constructor();
}