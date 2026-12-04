import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Constants that describe the location of the data source on device.
     */
    export class Location{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A value that indicates that the data source is located near the top end of the device.
         */
        static upper: AVFAudio.AVAudioSession.Location
        /**
         * A value that indicates that the data source is located near the bottom end of the device.
         */
        static lower: AVFAudio.AVAudioSession.Location
    }
}