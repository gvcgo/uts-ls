import * as Foundation from 'Foundation';
import * as MediaPlayer from 'MediaPlayer';

/**
 * The protocol used to let external media players send playback commands to an app.
 */
export interface MPPlayableContentDelegate<MPPlayableContentDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that the playable content manager’s context information has changed.
     * @paramLabel _
     * @paramLabel initiatePlaybackOfContentItemAt
     * @paramLabel completionHandler
     */
    playableContentManager<MPPlayableContentDelegate>(param1: MediaPlayer.MPPlayableContentManager, initiatePlaybackOfContentItemAt: Foundation.IndexPath, completionHandler: (param0: (Error))=> void): void;
    /**
     * Notifies the delegate that the playable content manager’s context information has changed.
     * @paramLabel _
     * @paramLabel initiatePlaybackOfContentItemAt
     */
    playableContentManager<MPPlayableContentDelegate>(param1: MediaPlayer.MPPlayableContentManager, initiatePlaybackOfContentItemAt: Foundation.IndexPath): void;
    /**
     * Notifies the delegate that the playable content manager’s context information has changed.
     * @paramLabel _
     * @paramLabel initializePlaybackQueueWithCompletionHandler
     */
    playableContentManager<MPPlayableContentDelegate>(param1: MediaPlayer.MPPlayableContentManager, initializePlaybackQueueWithCompletionHandler: (param0: (Error))=> void): void;
    /**
     * Notifies the delegate that the playable content manager’s context information has changed.
     * @paramLabel _
     * @paramLabel initializePlaybackQueueWithContentItems
     * @paramLabel completionHandler
     */
    playableContentManager<MPPlayableContentDelegate>(param1: MediaPlayer.MPPlayableContentManager, initializePlaybackQueueWithContentItems: any[], completionHandler: (param0: (Error))=> void): void;
    /**
     * Notifies the delegate that the playable content manager’s context information has changed.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    playableContentManager<MPPlayableContentDelegate>(param1: MediaPlayer.MPPlayableContentManager, didUpdate: MediaPlayer.MPPlayableContentManagerContext): void;
}