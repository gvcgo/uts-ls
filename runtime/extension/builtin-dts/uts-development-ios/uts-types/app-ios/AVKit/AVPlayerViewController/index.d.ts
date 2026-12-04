import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVKit from 'AVKit';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A view controller that displays content from a player and presents a native user interface to control playback.
 */
export class AVPlayerViewController extends UIKit.UIViewController{
    /**
     * The player object that provides the media content for the view controller to display.
     */
    player: AVFoundation.AVPlayer
    /**
     * A Boolean value that indicates whether the player view controller shows playback controls.
     */
    showsPlaybackControls: Swift.Bool
    /**
     * A Boolean value that determines whether the player view displays timecodes, if available.
     */
    showsTimecodes: Swift.Bool
    /**
     * A string that specifies how the video displays within the bounds of the view controller’s view.
     */
    videoGravity: AVFoundation.AVLayerVideoGravity
    /**
     * A Boolean value that indicates whether the player item’s first video frame is ready for display.
     */
    isReadyForDisplay: Swift.Bool
    /**
     * The size and position of the video image within the bounds of the view controller’s view.
     */
    videoBounds: CoreFoundation.CGRect
    /**
     * A view that displays between the video content and the playback controls.
     */
    contentOverlayView: UIKit.UIView
    /**
     * A Boolean value that indicates whether the player allows Picture in Picture playback.
     */
    allowsPictureInPicturePlayback: Swift.Bool
    /**
     * A Boolean value that indicates whether to perform video frame analysis.
     */
    allowsVideoFrameAnalysis: Swift.Bool
    /**
     * A Boolean value that indicates whether Picture in Picture starts automatically when transitioning to the background when the view controller presents its content inline.
     */
    canStartPictureInPictureAutomaticallyFromInline: Swift.Bool
    /**
     * A Boolean value that indicates whether the view controller updates Now Playing information.
     */
    updatesNowPlayingInfoCenter: Swift.Bool
    /**
     * A Boolean value that determines whether the player automatically displays in full screen when the user taps the play button.
     */
    entersFullScreenWhenPlaybackBegins: Swift.Bool
    /**
     * A Boolean value that indicates whether the player exits full-screen mode when playback ends.
     */
    exitsFullScreenWhenPlaybackEnds: Swift.Bool
    /**
     * A Boolean value that determines whether the player allows the user to skip media content.
     */
    requiresLinearPlayback: Swift.Bool
    /**
     * The pixel buffer attributes of the video frames the view controller presents.
     */
    pixelBufferAttributes: 
    /**
     * The delegate object for the player view controller.
     */
    delegate: AVKit.AVPlayerViewControllerDelegate
    /**
     * A list of user-selectable playback speeds to show in the playback speed control.
     */
    speeds: AVKit.AVPlaybackSpeed[]
    /**
     * The currently selected playback speed.
     */
    selectedSpeed: AVKit.AVPlaybackSpeed
    /**
     * Selects a specified playback speed.
     * @paramLabel _
     */
    selectSpeed(param1: AVKit.AVPlaybackSpeed): void;
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}