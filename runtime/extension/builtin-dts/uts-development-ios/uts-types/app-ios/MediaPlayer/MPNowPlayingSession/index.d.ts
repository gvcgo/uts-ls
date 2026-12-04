import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object that manages Now Playing information and remote commands for multiple players.
 */
export class MPNowPlayingSession extends ObjectiveC.NSObject{
    /**
     * Creates a Now Playing session object.
     * @paramLabel players
     */
    constructor(players: AVFoundation.AVPlayer[]);
    /**
     * The array of players associated with this session.
     */
    players: AVFoundation.AVPlayer[]
    /**
     * The Now Playing session’s delegate object.
     */
    delegate: MediaPlayer.MPNowPlayingSessionDelegate
    automaticallyPublishesNowPlayingInfo: Swift.Bool
    /**
     * The Now Playing information center associated with this session.
     */
    nowPlayingInfoCenter: MediaPlayer.MPNowPlayingInfoCenter
    /**
     * The remote command center associated with this session.
     */
    remoteCommandCenter: MediaPlayer.MPRemoteCommandCenter
    /**
     * A Boolean value that indicates whether this session can become the app’s active Now Playing session.
     */
    canBecomeActive: Swift.Bool
    /**
     * A Boolean value that indicates whether this session is the app’s active Now Playing session.
     */
    isActive: Swift.Bool
    /**
     * Asks the system to make this session the active Now Playing session.
     * @paramLabel completion
     */
    becomeActiveIfPossible(completion: (param0: (Swift.Bool))=> void): void;
    /**
     * Asks the system to make this session the active Now Playing session.
     */
    becomeActiveIfPossible(): Swift.Bool;
    /**
     * Adds a player to the session.
     * @paramLabel _
     */
    addPlayer(param1: AVFoundation.AVPlayer): void;
    /**
     * Removes a player from the session.
     * @paramLabel _
     */
    removePlayer(param1: AVFoundation.AVPlayer): void;
}