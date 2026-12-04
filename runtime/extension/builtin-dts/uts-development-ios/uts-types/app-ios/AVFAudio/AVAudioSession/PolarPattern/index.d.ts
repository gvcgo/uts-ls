import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Constants that describe the possible polar patterns of the data source on an iOS device.
     */
    export class PolarPattern{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A data source that’s equally sensitive to sound from any direction.
         */
        static omnidirectional: AVFAudio.AVAudioSession.PolarPattern
        /**
         * A data source that’s most sensitive to sound from the direction of the data source and is nearly insensitive to sound from the opposite direction.
         */
        static cardioid: AVFAudio.AVAudioSession.PolarPattern
        /**
         * A data source that’s most sensitive to sound from the direction of the data source and is less sensitive to sound from the opposite direction.
         */
        static subcardioid: AVFAudio.AVAudioSession.PolarPattern
        /**
         * A polar pattern that captures a stereo image of an audio source.
         */
        static stereo: AVFAudio.AVAudioSession.PolarPattern
    }
}