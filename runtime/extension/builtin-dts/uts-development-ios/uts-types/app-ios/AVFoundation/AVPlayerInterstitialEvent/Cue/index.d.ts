import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVPlayerInterstitialEvent{
    /**
     * A structure that defines standard cues to play interstitial content.
     */
    export class Cue{
        /**
         * Creates an interstitial event cue from its raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A cue that indicates that playback starts at the interstitial event time or date.
         */
        static noCue: AVFoundation.AVPlayerInterstitialEvent.Cue
        /**
         * A cue that indicates that playback occurs before starting primary playback, regardless of initial primary playback position.
         */
        static joinCue: AVFoundation.AVPlayerInterstitialEvent.Cue
        /**
         * A cue that indicates event playback occurs after primary playback ends without error, either at the end of the primary asset or at the client-specified forward playback end time.
         */
        static leaveCue: AVFoundation.AVPlayerInterstitialEvent.Cue
    }
}