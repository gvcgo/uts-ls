import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVPlayer{
    /**
     * The reasons a player is waiting to begin or resume playback.
     */
    export class WaitingReason{
        /**
         * Creates a waiting reason with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The player is waiting for an interstitial event to complete.
         */
        static interstitialEvent: AVFoundation.AVPlayer.WaitingReason
        /**
         * The player is waiting for appropriate playback conditions before starting playback.
         */
        static toMinimizeStalls: AVFoundation.AVPlayer.WaitingReason
        /**
         * The player is waiting because it’s monitoring the buffer’s fill rate to determine whether playback is likely to complete without interruptions.
         */
        static evaluatingBufferingRate: AVFoundation.AVPlayer.WaitingReason
        /**
         * The player is waiting because there’s no item to play.
         */
        static noItemToPlay: AVFoundation.AVPlayer.WaitingReason
        /**
         * The player is waiting for another participant in a coordinated playback session.
         */
        static waitingForCoordinatedPlayback: AVFoundation.AVPlayer.WaitingReason
    }
}