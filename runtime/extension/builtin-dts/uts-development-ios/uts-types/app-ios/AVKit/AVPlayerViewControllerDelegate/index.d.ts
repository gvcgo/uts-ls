import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as AVKit from 'AVKit';

/**
 * A protocol that defines the methods to implement to respond to player view controller events.
 */
export interface AVPlayerViewControllerDelegate<AVPlayerViewControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel willBeginFullScreenPresentationWithAnimationCoordinator
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, willBeginFullScreenPresentationWithAnimationCoordinator: UIKit.UIViewControllerTransitionCoordinator): void;
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel willEndFullScreenPresentationWithAnimationCoordinator
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, willEndFullScreenPresentationWithAnimationCoordinator: UIKit.UIViewControllerTransitionCoordinator): void;
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel restoreUserInterfaceForFullScreenExitWithCompletionHandler
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, restoreUserInterfaceForFullScreenExitWithCompletionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel _
     */
    playerViewControllerRestoreUserInterfaceForFullScreenExit<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): Swift.Bool;
    /**
     * Tells the delegate when Picture in Picture is about to start.
     * @paramLabel _
     */
    playerViewControllerWillStartPictureInPicture<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): void;
    /**
     * Tells the delegate when Picture in Picture starts.
     * @paramLabel _
     */
    playerViewControllerDidStartPictureInPicture<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): void;
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel failedToStartPictureInPictureWithError
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, failedToStartPictureInPictureWithError: Error): void;
    /**
     * Tells the delegate when Picture in Picture is about to stop.
     * @paramLabel _
     */
    playerViewControllerWillStopPictureInPicture<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): void;
    /**
     * Tells the delegate when Picture in Picture stops.
     * @paramLabel _
     */
    playerViewControllerDidStopPictureInPicture<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): void;
    /**
     * Asks the delegate whether the player view controller automatically dismisses itself when Picture in Picture starts.
     * @paramLabel _
     */
    playerViewControllerShouldAutomaticallyDismissAtPictureInPictureStart<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): Swift.Bool;
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel restoreUserInterfaceForPictureInPictureStopWithCompletionHandler
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, restoreUserInterfaceForPictureInPictureStopWithCompletionHandler: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel _
     */
    playerViewControllerRestoreUserInterfaceForPictureInPictureStop<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController): Swift.Bool;
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel willPresent
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, willPresent: AVKit.AVInterstitialTimeRange): void;
    /**
     * Tells the delegate to restore the app’s user interface after returning from a full-screen presentation.
     * @paramLabel _
     * @paramLabel didPresent
     */
    playerViewController<AVPlayerViewControllerDelegate>(param1: AVKit.AVPlayerViewController, didPresent: AVKit.AVInterstitialTimeRange): void;
}