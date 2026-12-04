import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Constants that indicate the directions in which a data source can point, relative to the device’s natural orientation.
     */
    export class Orientation{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A data source that points upward.
         */
        static top: AVFAudio.AVAudioSession.Orientation
        /**
         * A data source that points downward.
         */
        static bottom: AVFAudio.AVAudioSession.Orientation
        /**
         * A data source that points outward from the front of the device, toward the user.
         */
        static front: AVFAudio.AVAudioSession.Orientation
        /**
         * A data source that points outward from the back of the device, away from the user.
         */
        static back: AVFAudio.AVAudioSession.Orientation
        /**
         * A data source that points outward to the left of the device, away from the user.
         */
        static left: AVFAudio.AVAudioSession.Orientation
        /**
         * A data source that points outward to the right of the device, away from the user.
         */
        static right: AVFAudio.AVAudioSession.Orientation
    }
}