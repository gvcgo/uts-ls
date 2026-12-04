import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object that you use to set now-playing information for media being played by your app.
 */
export class MPNowPlayingInfoCenter extends ObjectiveC.NSObject{
    static default(): MediaPlayer.MPNowPlayingInfoCenter;
    /**
     * The current now-playing information for the default now playing info center.
     */
    nowPlayingInfo: 
    /**
     * The current playback state of the app.
     */
    playbackState: MediaPlayer.MPNowPlayingPlaybackState
}