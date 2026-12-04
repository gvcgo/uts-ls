import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * A protocol that defines the methods to implement to participate in playback coordination.
 */
export interface AVPlayerPlaybackCoordinatorDelegate<AVPlayerPlaybackCoordinatorDelegate> extends NSObjectProtocol{
    /**
     * Asks the delegate for time ranges in a player item that don’t correspond to the primary content.
     * @paramLabel _
     * @paramLabel identifierFor
     */
    playbackCoordinator<AVPlayerPlaybackCoordinatorDelegate>(param1: AVFoundation.AVPlayerPlaybackCoordinator, identifierFor: AVFoundation.AVPlayerItem): Swift.String;
    /**
     * Asks the delegate for time ranges in a player item that don’t correspond to the primary content.
     * @paramLabel _
     * @paramLabel interstitialTimeRangesFor
     */
    playbackCoordinator<AVPlayerPlaybackCoordinatorDelegate>(param1: AVFoundation.AVPlayerPlaybackCoordinator, interstitialTimeRangesFor: AVFoundation.AVPlayerItem): Foundation.NSValue[];
}