import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';

/**
 * An object that responds to remote control events sent by external accessories and system controls.
 */
export class MPRemoteCommandCenter extends ObjectiveC.NSObject{
    /**
     * The command object for pausing playback of the current item.
     */
    pauseCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for starting playback of the current item.
     */
    playCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for stopping playback of the current item.
     */
    stopCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for toggling between playing and pausing the current item.
     */
    togglePlayPauseCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for enabling a language option.
     */
    enableLanguageOptionCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for disabling a language option
     */
    disableLanguageOptionCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for changing the playback rate of the current media item.
     */
    changePlaybackRateCommand: MediaPlayer.MPChangePlaybackRateCommand
    /**
     * The command object for changing the repeat mode.
     */
    changeRepeatModeCommand: MediaPlayer.MPChangeRepeatModeCommand
    /**
     * The command object for changing the shuffle mode.
     */
    changeShuffleModeCommand: MediaPlayer.MPChangeShuffleModeCommand
    /**
     * The command object for selecting the next track.
     */
    nextTrackCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for selecting the previous track.
     */
    previousTrackCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for playing a future point in a media item.
     */
    skipForwardCommand: MediaPlayer.MPSkipIntervalCommand
    /**
     * The command object for playing a previous point in a media item.
     */
    skipBackwardCommand: MediaPlayer.MPSkipIntervalCommand
    /**
     * The command object for seeking forward through a single media item.
     */
    seekForwardCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for seeking backward through a single media item.
     */
    seekBackwardCommand: MediaPlayer.MPRemoteCommand
    /**
     * The command object for changing the playback position in a media item.
     */
    changePlaybackPositionCommand: MediaPlayer.MPChangePlaybackPositionCommand
    /**
     * The command object for rating a media item.
     */
    ratingCommand: MediaPlayer.MPRatingCommand
    /**
     * The command object for indicating that a user likes what is currently playing.
     */
    likeCommand: MediaPlayer.MPFeedbackCommand
    /**
     * The command object for indicating that a user dislikes what is currently playing.
     */
    dislikeCommand: MediaPlayer.MPFeedbackCommand
    /**
     * The command object for indicating that a user wants to remember a media item.
     */
    bookmarkCommand: MediaPlayer.MPFeedbackCommand
    /**
     * Returns the shared object you use to access the system’s remote command objects.
     */
    static shared(): MediaPlayer.MPRemoteCommandCenter;
}