import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Constants that specify optional audio behaviors.
     */
    export class CategoryOptions{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * An option that indicates whether audio from this session mixes with audio from active sessions in other audio apps.
         */
        static mixWithOthers: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that reduces the volume of other audio sessions while audio from this session plays.
         */
        static duckOthers: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that determines whether Bluetooth hands-free devices appear as available input routes.
         */
        static allowBluetooth: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that determines whether audio from the session defaults to the built-in speaker instead of the receiver.
         */
        static defaultToSpeaker: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that determines whether to pause spoken audio content from other sessions when your app plays its audio.
         */
        static interruptSpokenAudioAndMixWithOthers: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that determines whether you can stream audio from this session to Bluetooth devices that support the Advanced Audio Distribution Profile (A2DP).
         */
        static allowBluetoothA2DP: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that determines whether you can stream audio from this session to AirPlay devices.
         */
        static allowAirPlay: AVFAudio.AVAudioSession.CategoryOptions
        /**
         * An option that indicates whether the system interrupts the audio session when it mutes the built-in microphone.
         */
        static overrideMutedMicrophoneInterruption: AVFAudio.AVAudioSession.CategoryOptions
    }
}