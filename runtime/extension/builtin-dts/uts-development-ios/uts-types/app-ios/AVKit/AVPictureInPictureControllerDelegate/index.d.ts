import * as Swift from 'Swift';
import * as AVKit from 'AVKit';

/**
 * A protocol to adopt to respond to Picture in Picture events.
 */
export interface AVPictureInPictureControllerDelegate<AVPictureInPictureControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that Picture in Picture is about to start.
     * @paramLabel _
     */
    pictureInPictureControllerWillStartPictureInPicture<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController): void;
    /**
     * Tells the delegate that Picture in Picture started.
     * @paramLabel _
     */
    pictureInPictureControllerDidStartPictureInPicture<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController): void;
    /**
     * Tells the delegate that Picture in Picture failed to start.
     * @paramLabel _
     * @paramLabel failedToStartPictureInPictureWithError
     */
    pictureInPictureController<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController, failedToStartPictureInPictureWithError: Error): void;
    /**
     * Tells the delegate that Picture in Picture is about to stop.
     * @paramLabel _
     */
    pictureInPictureControllerWillStopPictureInPicture<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController): void;
    /**
     * Tells the delegate that Picture in Picture stopped.
     * @paramLabel _
     */
    pictureInPictureControllerDidStopPictureInPicture<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController): void;
    /**
     * Tells the delegate that Picture in Picture failed to start.
     * @paramLabel _
     * @paramLabel restoreUserInterfaceForPictureInPictureStopWithCompletionHandler
     */
    pictureInPictureController<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController, restoreUserInterfaceForPictureInPictureStopWithCompletionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * Tells the delegate that Picture in Picture failed to start.
     * @paramLabel _
     */
    pictureInPictureController<AVPictureInPictureControllerDelegate>(param1: AVKit.AVPictureInPictureController): Swift.Bool;
}