import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A type of movie player that manages the playback of a movie from a file or a network stream. 
 */
export class MPMoviePlayerController extends ObjectiveC.NSObject{
    /**
     * Returns a 
 object initialized with the movie at the specified URL.
     * @paramLabel contentURL
     */
    constructor(contentURL: Foundation.URL);
    /**
     * The URL that points to the movie file.
     */
    contentURL: Foundation.URL
    /**
     * The view containing the movie content and controls.
     */
    view: UIKit.UIView
    /**
     * A customizable view that is displayed behind the movie content.
     */
    backgroundView: UIKit.UIView
    /**
     * The current playback state of the movie player.
     */
    playbackState: MediaPlayer.MPMoviePlaybackState
    /**
     * The network load state of the movie player.
     */
    loadState: MediaPlayer.MPMovieLoadState
    /**
     * The style of the playback controls.
     */
    controlStyle: MediaPlayer.MPMovieControlStyle
    /**
     * Determines how the movie player repeats the playback of the movie.
     */
    repeatMode: MediaPlayer.MPMovieRepeatMode
    /**
     * A Boolean that indicates whether a movie should begin playback automatically.
     */
    shouldAutoplay: Swift.Bool
    /**
     * A Boolean that indicates whether the movie player is in full-screen mode.
     */
    isFullscreen: Swift.Bool
    /**
     * Causes the movie player to enter or exit full-screen mode.
     * @paramLabel _
     * @paramLabel animated
     */
    setFullscreen(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The scaling mode to use when displaying the movie.
     */
    scalingMode: MediaPlayer.MPMovieScalingMode
    /**
     * A Boolean that indicates whether the first video frame of the movie is ready to be displayed.
     */
    readyForDisplay: Swift.Bool
    /**
     * The types of media available in the movie.
     */
    movieMediaTypes: MediaPlayer.MPMovieMediaTypeMask
    /**
     * The playback type of the movie.
     */
    movieSourceType: MediaPlayer.MPMovieSourceType
    /**
     * The duration of the movie, measured in seconds.
     */
    duration: Swift.Double
    /**
     * The amount of currently playable content.
     */
    playableDuration: Swift.Double
    /**
     * The width and height of the movie frame. 
     */
    naturalSize: CoreFoundation.CGSize
    /**
     * The time, specified in seconds within the video timeline, when playback should start.
     */
    initialPlaybackTime: Swift.Double
    /**
     * The end time (measured in seconds) for playback of the movie.
     */
    endPlaybackTime: Swift.Double
    /**
     * Specifies whether the movie player allows AirPlay movie playback.
     */
    allowsAirPlay: Swift.Bool
    /**
     * Indicates whether the movie player is currently playing video via AirPlay.
     */
    isAirPlayVideoActive: Swift.Bool
    /**
     * Returns a 
 object initialized with the movie at the specified URL.
     */
    constructor();
    /**
     * Captures and returns a thumbnail image from the current movie. 
     * @paramLabel atTime
     * @paramLabel timeOption
     */
    thumbnailImage(atTime: Swift.Double, timeOption: MediaPlayer.MPMovieTimeOption): UIKit.UIImage;
    /**
     * Captures one or more thumbnail images asynchronously from the current movie.
     * @paramLabel atTimes
     * @paramLabel timeOption
     */
    requestThumbnailImages(atTimes: , timeOption: MediaPlayer.MPMovieTimeOption): void;
    /**
     * Cancels all pending asynchronous thumbnail image requests. 
     */
    cancelAllThumbnailImageRequests(): void;
    /**
     * Obtains the most recent time-based metadata provided by the streamed movie.
     */
    timedMetadata: 
    /**
     * A snapshot of the network playback log for the movie player if it is playing a network stream.
     */
    accessLog: MediaPlayer.MPMovieAccessLog
    /**
     * A snapshot of the playback failure error log for the movie player if it is playing a network stream.
     */
    errorLog: MediaPlayer.MPMovieErrorLog
    /**
     * A Boolean value that indicates whether the movie player should use the app’s audio session.
     */
    useApplicationAudioSession: Swift.Bool
}