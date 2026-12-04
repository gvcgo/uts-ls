import * as Swift from 'Swift';
import * as AVFAudio from 'AVFAudio';

/**
 * A protocol that defines the methods to respond to audio playback events and decoding errors.
 */
export interface AVAudioPlayerDelegate<AVAudioPlayerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the audio finishes playing.
     * @paramLabel _
     * @paramLabel successfully
     */
    audioPlayerDidFinishPlaying<AVAudioPlayerDelegate>(param1: AVFAudio.AVAudioPlayer, successfully: Swift.Bool): void;
    /**
     * Tells the delegate when an audio player encounters a decoding error during playback.
     * @paramLabel _
     * @paramLabel error
     */
    audioPlayerDecodeErrorDidOccur<AVAudioPlayerDelegate>(param1: AVFAudio.AVAudioPlayer, error: Error): void;
    /**
     * Tells the delegate when the system interrupts the audio player’s playback.
     * @paramLabel _
     */
    audioPlayerBeginInterruption<AVAudioPlayerDelegate>(param1: AVFAudio.AVAudioPlayer): void;
    /**
     * Tells the delegate when the audio session interruption ends with flags.
     * @paramLabel _
     * @paramLabel withOptions
     */
    audioPlayerEndInterruption<AVAudioPlayerDelegate>(param1: AVFAudio.AVAudioPlayer, withOptions: Swift.Int): void;
}