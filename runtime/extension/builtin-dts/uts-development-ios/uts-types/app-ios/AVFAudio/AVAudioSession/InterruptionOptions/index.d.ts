import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Constants that indicate the state of an audio session after an interruption.
     */
    export class InterruptionOptions{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option that indicates the interruption by another audio session has ended and the app can resume its audio session.
         */
        static shouldResume: AVFAudio.AVAudioSession.InterruptionOptions
    }
}