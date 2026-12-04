import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVPlayer{
    /**
     * A structure that represents a rate change reason.
     */
    export class RateDidChangeReason{
        /**
         * Creates a reason with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An app makes a call to set the player’s rate.
         */
        static setRateCalled: AVFoundation.AVPlayer.RateDidChangeReason
        /**
         * An attempt to change the player’s rate fails.
         */
        static setRateFailed: AVFoundation.AVPlayer.RateDidChangeReason
        /**
         * The system interrupts the app’s audio session.
         */
        static audioSessionInterrupted: AVFoundation.AVPlayer.RateDidChangeReason
        /**
         * An app transitions to the background.
         */
        static appBackgrounded: AVFoundation.AVPlayer.RateDidChangeReason
    }
}