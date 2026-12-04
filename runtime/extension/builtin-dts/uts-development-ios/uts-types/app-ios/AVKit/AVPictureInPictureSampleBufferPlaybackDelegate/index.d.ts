import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVKit from 'AVKit';

/**
 * A protocol for controlling playback from a sample buffer display layer in Picture in Picture.
 */
export interface AVPictureInPictureSampleBufferPlaybackDelegate<AVPictureInPictureSampleBufferPlaybackDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user has requested skipping forward or backward by the indicated time interval.
     * @paramLabel _
     * @paramLabel setPlaying
     */
    pictureInPictureController<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController, setPlaying: Swift.Bool): void;
    /**
     * Asks the delegate for the current playable time range.
     * @paramLabel _
     */
    pictureInPictureControllerTimeRangeForPlayback<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController): CoreMedia.CMTimeRange;
    /**
     * Asks delegate to indicate whether the playback UI reflects a playing or paused state, regardless of the current playback rate.
     * @paramLabel _
     */
    pictureInPictureControllerIsPlaybackPaused<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController): Swift.Bool;
    /**
     * Tells the delegate that the user has requested skipping forward or backward by the indicated time interval.
     * @paramLabel _
     * @paramLabel didTransitionToRenderSize
     */
    pictureInPictureController<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController, didTransitionToRenderSize: CoreMedia.CMVideoDimensions): void;
    /**
     * Tells the delegate that the user has requested skipping forward or backward by the indicated time interval.
     * @paramLabel _
     * @paramLabel skipByInterval
     * @paramLabel completion
     */
    pictureInPictureController<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController, skipByInterval: CoreMedia.CMTime, completion: (param0: void)=> void): void;
    /**
     * Tells the delegate that the user has requested skipping forward or backward by the indicated time interval.
     * @paramLabel _
     * @paramLabel skipByInterval
     */
    pictureInPictureController<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController, skipByInterval: CoreMedia.CMTime): void;
    /**
     * Asks the delegate whether to always prohibit background audio playback.
     * @paramLabel _
     */
    pictureInPictureControllerShouldProhibitBackgroundAudioPlayback<AVPictureInPictureSampleBufferPlaybackDelegate>(param1: AVKit.AVPictureInPictureController): Swift.Bool;
}