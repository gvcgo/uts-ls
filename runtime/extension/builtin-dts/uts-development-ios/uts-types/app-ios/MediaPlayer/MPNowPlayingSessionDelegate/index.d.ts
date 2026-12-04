import * as MediaPlayer from 'MediaPlayer';

/**
 * A protocol that defines the delegate interface for a Now Playing session.
 */
export interface MPNowPlayingSessionDelegate<MPNowPlayingSessionDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the session changed its active status.
     * @paramLabel _
     */
    nowPlayingSessionDidChangeActive<MPNowPlayingSessionDelegate>(param1: MediaPlayer.MPNowPlayingSession): void;
    /**
     * Tells the delegate that the session is eligible to become active.
     * @paramLabel _
     */
    nowPlayingSessionDidChangeCanBecomeActive<MPNowPlayingSessionDelegate>(param1: MediaPlayer.MPNowPlayingSession): void;
}