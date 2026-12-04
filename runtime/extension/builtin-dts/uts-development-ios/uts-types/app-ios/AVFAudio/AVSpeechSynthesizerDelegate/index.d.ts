import * as Foundation from 'Foundation';
import * as AVFAudio from 'AVFAudio';

/**
 * A delegate protocol that contains optional methods you can implement to respond to events that occur during speech synthesis.
 */
export interface AVSpeechSynthesizerDelegate<AVSpeechSynthesizerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the synthesizer cancels speaking an utterance.
     * @paramLabel _
     * @paramLabel didStart
     */
    speechSynthesizer<AVSpeechSynthesizerDelegate>(param1: AVFAudio.AVSpeechSynthesizer, didStart: AVFAudio.AVSpeechUtterance): void;
    /**
     * Tells the delegate when the synthesizer cancels speaking an utterance.
     * @paramLabel _
     * @paramLabel didFinish
     */
    speechSynthesizer<AVSpeechSynthesizerDelegate>(param1: AVFAudio.AVSpeechSynthesizer, didFinish: AVFAudio.AVSpeechUtterance): void;
    /**
     * Tells the delegate when the synthesizer cancels speaking an utterance.
     * @paramLabel _
     * @paramLabel didPause
     */
    speechSynthesizer<AVSpeechSynthesizerDelegate>(param1: AVFAudio.AVSpeechSynthesizer, didPause: AVFAudio.AVSpeechUtterance): void;
    /**
     * Tells the delegate when the synthesizer cancels speaking an utterance.
     * @paramLabel _
     * @paramLabel didContinue
     */
    speechSynthesizer<AVSpeechSynthesizerDelegate>(param1: AVFAudio.AVSpeechSynthesizer, didContinue: AVFAudio.AVSpeechUtterance): void;
    /**
     * Tells the delegate when the synthesizer cancels speaking an utterance.
     * @paramLabel _
     * @paramLabel didCancel
     */
    speechSynthesizer<AVSpeechSynthesizerDelegate>(param1: AVFAudio.AVSpeechSynthesizer, didCancel: AVFAudio.AVSpeechUtterance): void;
    /**
     * Tells the delegate when the synthesizer cancels speaking an utterance.
     * @paramLabel _
     * @paramLabel willSpeakRangeOfSpeechString
     * @paramLabel utterance
     */
    speechSynthesizer<AVSpeechSynthesizerDelegate>(param1: AVFAudio.AVSpeechSynthesizer, willSpeakRangeOfSpeechString: Foundation._NSRange, utterance: AVFAudio.AVSpeechUtterance): void;
}