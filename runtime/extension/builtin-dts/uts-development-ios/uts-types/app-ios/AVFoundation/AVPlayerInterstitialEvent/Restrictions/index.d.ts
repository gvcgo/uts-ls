import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVPlayerInterstitialEvent{
    /**
     * Constants that define restrictions on the playback of interstitial content.
     */
    export class Restrictions{
        /**
         * Creates a restriction with an integer.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * A restriction that indicates the event doesn’t allow seeking forward within an interstitial item.
         */
        static constrainsSeekingForwardInPrimaryContent: AVFoundation.AVPlayerInterstitialEvent.Restrictions
        /**
         * A restriction that indicates the event doesn’t allow advancing the current time within an interstitial item.
         */
        static requiresPlaybackAtPreferredRateForAdvancement: AVFoundation.AVPlayerInterstitialEvent.Restrictions
    }
}