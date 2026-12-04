import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * An object that produces synthesized speech from text utterances and enables monitoring or controlling of ongoing speech.
 */
export class AVSpeechSynthesizer extends ObjectiveC.NSObject{
    /**
     * The delegate object for the speech synthesizer.
     */
    delegate: AVFAudio.AVSpeechSynthesizerDelegate
    /**
     * A Boolean value that indicates whether the speech synthesizer is speaking or is in a paused state and has utterances to speak.
     */
    isSpeaking: Swift.Bool
    /**
     * A Boolean value that indicates whether a speech synthesizer is in a paused state.
     */
    isPaused: Swift.Bool
    /**
     * Adds the utterance you specify to the speech synthesizer’s queue.
     * @paramLabel _
     */
    speak(param1: AVFAudio.AVSpeechUtterance): void;
    /**
     * Generates audio buffers and associated metadata for storage or further speech synthesis processing.
     * @paramLabel _
     * @paramLabel toBufferCallback
     */
    write(param1: AVFAudio.AVSpeechUtterance, toBufferCallback: (param0: (AVFAudio.AVAudioBuffer))=> void): void;
    /**
     * Generates audio buffers and associated metadata for storage or further speech synthesis processing.
     * @paramLabel _
     * @paramLabel toBufferCallback
     * @paramLabel toMarkerCallback
     */
    write(param1: AVFAudio.AVSpeechUtterance, toBufferCallback: (param0: (AVFAudio.AVAudioBuffer))=> void, toMarkerCallback: (param0: (AVFAudio.AVSpeechSynthesisMarker[]))=> void): void;
    /**
     * Stops speech at the boundary you specify.
     * @paramLabel at
     */
    stopSpeaking(at: AVFAudio.AVSpeechBoundary): Swift.Bool;
    /**
     * Pauses speech at the boundary you specify.
     * @paramLabel at
     */
    pauseSpeaking(at: AVFAudio.AVSpeechBoundary): Swift.Bool;
    /**
     * Resumes speech from its paused point.
     */
    continueSpeaking(): Swift.Bool;
    /**
     * An array of audio session channels to route generated speech.
     */
    outputChannels: AVFAudio.AVAudioSessionChannelDescription[]
    /**
     * A Boolean value that specifies whether the app manages the audio session.
     */
    usesApplicationAudioSession: Swift.Bool
    /**
     * A Boolean value that specifies whether to send synthesized speech to an active call.
     */
    mixToTelephonyUplink: Swift.Bool
    constructor();
}