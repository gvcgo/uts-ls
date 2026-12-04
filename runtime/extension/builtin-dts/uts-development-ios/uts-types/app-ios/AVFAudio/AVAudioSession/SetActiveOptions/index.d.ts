import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Options that provide additional information about your app’s audio intentions upon session deactivation.
     */
    export class SetActiveOptions{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option that indicates that the system should notify other apps that you’ve deactivated your app’s audio session.
         */
        static notifyOthersOnDeactivation: AVFAudio.AVAudioSession.SetActiveOptions
    }
}