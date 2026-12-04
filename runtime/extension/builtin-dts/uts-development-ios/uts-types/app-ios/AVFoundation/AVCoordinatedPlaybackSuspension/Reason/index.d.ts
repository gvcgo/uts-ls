import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCoordinatedPlaybackSuspension{
    /**
     * Constants that identify playback suspension reasons.
     */
    export class Reason{
        /**
         * Creates a suspension with a raw string value.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a suspension with a raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The system interrupts a participant’s audio session.
         */
        static audioSessionInterrupted: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
        /**
         * The player object is buffering media data after a stall.
         */
        static stallRecovery: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
        /**
         * A participant is playing content other than the primary content.
         */
        static playingInterstitial: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
        /**
         * It’s not possible for a participant to start or resume coordinated playback.
         */
        static coordinatedPlaybackNotPossible: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
        /**
         * A playback object requires user intervention to resume playback.
         */
        static userActionRequired: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
        /**
         * A participant is actively changing the current time.
         */
        static userIsChangingCurrentTime: AVFoundation.AVCoordinatedPlaybackSuspension.Reason
    }
}