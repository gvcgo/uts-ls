import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A shared content manager used to control interactions between your media app and system-provided or external media player interfaces.
 */
export class MPPlayableContentManager extends ObjectiveC.NSObject{
    /**
     * The data source provided by the app.
     */
    dataSource: MediaPlayer.MPPlayableContentDataSource
    /**
     * A delegate that lets the media player manage the app’s playback queue.
     */
    delegate: MediaPlayer.MPPlayableContentDelegate
    /**
     * The current state of the playable content endpoint.
     */
    context: MediaPlayer.MPPlayableContentManagerContext
    /**
     * The content items currently playing based on their identifiers.
     */
    nowPlayingIdentifiers: Swift.String[]
    /**
     * Returns the current content manager instance.
     */
    static shared(): MPPlayableContentManager;
    /**
     * Reloads the data from the data source.
     */
    reloadData(): void;
    /**
     * Updates several Media Player content items at once.
     */
    beginUpdates(): void;
    /**
     * Ends a synchronized update.
     */
    endUpdates(): void;
    constructor();
}