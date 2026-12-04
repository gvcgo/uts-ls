import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A protocol that defines the methods to respond to audio recording events and encoding errors.
 */
export interface AVAudioRecorderDelegate<AVAudioRecorderDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when recording stops or finishes due to reaching its time limit.
     * @paramLabel _
     * @paramLabel successfully
     */
    audioRecorderDidFinishRecording<AVAudioRecorderDelegate>(param1: AVFAudio.AVAudioRecorder, successfully: Swift.Bool): void;
    /**
     * Tells the delegate that the audio recorder encountered an encoding error during recording.
     * @paramLabel _
     * @paramLabel error
     */
    audioRecorderEncodeErrorDidOccur<AVAudioRecorderDelegate>(param1: AVFAudio.AVAudioRecorder, error: Error): void;
    /**
     * Tells the delegate that the system interrupted the audio recording.
     * @paramLabel _
     */
    audioRecorderBeginInterruption<AVAudioRecorderDelegate>(param1: AVFAudio.AVAudioRecorder): void;
    /**
     * Tells the delegate that the audio session interruption ended with flags.
     * @paramLabel _
     * @paramLabel withOptions
     */
    audioRecorderEndInterruption<AVAudioRecorderDelegate>(param1: AVFAudio.AVAudioRecorder, withOptions: Swift.Int): void;
}