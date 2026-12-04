import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';
import * as Foundation from 'Foundation';

/**
 * The data source providing media metadata to external media players so they can build user interfaces displaying your app’s content.
 */
export interface MPPlayableContentDataSource<MPPlayableContentDataSource> extends NSObjectProtocol{
    /**
     * Starts to load the children of the indicated index.
     * @paramLabel at
     * @paramLabel completionHandler
     */
    beginLoadingChildItems<MPPlayableContentDataSource>(at: Foundation.IndexPath, completionHandler: (param0: (Error))=> void): void;
    /**
     * Starts to load the children of the indicated index.
     * @paramLabel at
     */
    beginLoadingChildItems<MPPlayableContentDataSource>(at: Foundation.IndexPath): void;
    /**
     * Returns a Boolean value indicating whether the provided content supports playback progress.
     * @paramLabel at
     */
    childItemsDisplayPlaybackProgress<MPPlayableContentDataSource>(at: Foundation.IndexPath): Swift.Bool;
    /**
     * Retrieves the content item associated with the provided identifier.
     * @paramLabel forIdentifier
     * @paramLabel completionHandler
     */
    contentItem<MPPlayableContentDataSource>(forIdentifier: Swift.String, completionHandler: (param0: [MediaPlayer.MPContentItem, Error])=> void): void;
    /**
     * Retrieves the content item associated with the provided identifier.
     * @paramLabel forIdentifier
     */
    contentItem<MPPlayableContentDataSource>(forIdentifier: Swift.String): MediaPlayer.MPContentItem;
    /**
     * Provides the number of child nodes for the indicated node.
     * @paramLabel at
     */
    numberOfChildItems<MPPlayableContentDataSource>(at: Foundation.IndexPath): Swift.Int;
    /**
     * Retrieves the content item associated with the provided identifier.
     * @paramLabel at
     */
    contentItem<MPPlayableContentDataSource>(at: Foundation.IndexPath): MediaPlayer.MPContentItem;
}