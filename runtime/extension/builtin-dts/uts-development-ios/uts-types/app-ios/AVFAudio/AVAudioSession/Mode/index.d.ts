import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

export namespace AVAudioSession{
    /**
     * Audio session mode identifiers.
     */
    export class Mode{
        /**
         * Creates a new instance with the raw value you specify.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The default audio session mode.
         */
        static default: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that indicates that your app is performing two-way voice communication, such as using Voice over Internet Protocol (VoIP).
         */
        static voiceChat: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that the GameKit framework sets on behalf of an application that uses GameKit’s voice chat service.
         */
        static gameChat: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that indicates that your app is recording a movie.
         */
        static videoRecording: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that indicates that your app is performing measurement of audio input or output.
         */
        static measurement: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that indicates that your app is playing back movie content.
         */
        static moviePlayback: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that indicates that your app is engaging in online video conferencing.
         */
        static videoChat: AVFAudio.AVAudioSession.Mode
        /**
         * A mode used for continuous spoken audio to pause the audio when another app plays a short audio prompt.
         */
        static spokenAudio: AVFAudio.AVAudioSession.Mode
        /**
         * A mode that indicates that your app plays audio using text-to-speech.
         */
        static voicePrompt: AVFAudio.AVAudioSession.Mode
    }
}