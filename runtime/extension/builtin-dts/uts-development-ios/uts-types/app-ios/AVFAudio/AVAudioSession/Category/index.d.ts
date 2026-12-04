import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Audio session category identifiers.
     */
    export class Category{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The category for an app in which sound playback is nonprimary — that is, your app also works with the sound turned off.
         */
        static ambient: AVFAudio.AVAudioSession.Category
        /**
         * The default audio session category.
         */
        static soloAmbient: AVFAudio.AVAudioSession.Category
        /**
         * The category for playing recorded music or other sounds that are central to the successful use of your app.
         */
        static playback: AVFAudio.AVAudioSession.Category
        /**
         * The category for recording audio while also silencing playback audio.
         */
        static record: AVFAudio.AVAudioSession.Category
        /**
         * The category for recording (input) and playback (output) of audio, such as for a Voice over Internet Protocol (VoIP) app.
         */
        static playAndRecord: AVFAudio.AVAudioSession.Category
        /**
         * The category for using an audio hardware codec or signal processor while not playing or recording audio.
         */
        static audioProcessing: AVFAudio.AVAudioSession.Category
        /**
         * The category for routing distinct streams of audio data to different output devices at the same time.
         */
        static multiRoute: AVFAudio.AVAudioSession.Category
    }
}