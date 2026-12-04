export * from "./ContentSource"

import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as AVKit from 'AVKit';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A controller that responds to user-initiated Picture in Picture playback of video in a floating, resizable window.
 */
export class AVPictureInPictureController extends ObjectiveC.NSObject{
    /**
     * Returns a Boolean value that indicates whether the current device supports Picture in Picture.
     */
    static isPictureInPictureSupported(): Swift.Bool;
    /**
     * Returns a system-default template image that’s compatible with a trait collection for the button that starts Picture in Picture in your app.
     * @paramLabel compatibleWith
     */
    static pictureInPictureButtonStartImage(compatibleWith: UIKit.UITraitCollection): UIKit.UIImage;
    /**
     * Returns a system-default template image that’s compatible with a trait collection for the button that stops Picture in Picture in your app.
     * @paramLabel compatibleWith
     */
    static pictureInPictureButtonStopImage(compatibleWith: UIKit.UITraitCollection): UIKit.UIImage;
    /**
     * A system-default template image for the button that starts Picture in Picture in your app.
     */
    static pictureInPictureButtonStartImage: UIKit.UIImage
    /**
     * A system-default template image for the button that stops Picture in Picture in your app.
     */
    static pictureInPictureButtonStopImage: UIKit.UIImage
    /**
     * Creates a Picture in Picture controller with a player layer.
     * @paramLabel contentSource
     */
    constructor(contentSource: AVKit.AVPictureInPictureController.ContentSource);
    /**
     * Creates a Picture in Picture controller with a player layer.
     * @paramLabel playerLayer
     */
    constructor(playerLayer: AVFoundation.AVPlayerLayer);
    /**
     * The source of the controller’s content.
     */
    contentSource: AVKit.AVPictureInPictureController.ContentSource
    /**
     * The layer that displays the video content.
     */
    playerLayer: AVFoundation.AVPlayerLayer
    /**
     * A delegate object for a Picture in Picture controller.
     */
    delegate: AVKit.AVPictureInPictureControllerDelegate
    /**
     * Starts Picture in Picture, if possible.
     */
    startPictureInPicture(): void;
    /**
     * Stops Picture in Picture, if active.
     */
    stopPictureInPicture(): void;
    /**
     * A Boolean value that indicates whether Picture in Picture playback is currently possible.
     */
    isPictureInPicturePossible: Swift.Bool
    /**
     * A Boolean value that indicates whether the Picture in Picture window is onscreen.
     */
    isPictureInPictureActive: Swift.Bool
    /**
     * A Boolean value that indicates whether the system suspends the controller’s Picture in Picture window.
     */
    isPictureInPictureSuspended: Swift.Bool
    /**
     * A Boolean value that determines whether the controller allows the user to skip media content.
     */
    requiresLinearPlayback: Swift.Bool
    /**
     * A Boolean value that indicates whether Picture in Picture starts automatically when the controller embeds its content inline and the app transitions to the background.
     */
    canStartPictureInPictureAutomaticallyFromInline: Swift.Bool
    /**
     * Creates a Picture in Picture controller with a player layer.
     */
    constructor();
    /**
     * Invalidates the controller’s current playback state and fetches the updated state from the sample buffer playback delegate object.
     */
    invalidatePlaybackState(): void;
}