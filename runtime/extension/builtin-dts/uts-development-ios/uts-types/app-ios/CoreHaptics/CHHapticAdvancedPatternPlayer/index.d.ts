import * as CoreHaptics from 'CoreHaptics';
import * as Swift from 'Swift';

/**
 * A protocol that defines an advanced pattern player capable of looping, seeking, pausing, and resuming haptic playback.
 */
export interface CHHapticAdvancedPatternPlayer<CHHapticAdvancedPatternPlayer> extends CHHapticPatternPlayer, NSObjectProtocol{
    /**
     * Pauses the haptic player during playback.
     * @paramLabel atTime
     */
    pause<CHHapticAdvancedPatternPlayer>(atTime: Swift.Double): void;
    /**
     * Resumes playing a paused haptic.
     * @paramLabel atTime
     */
    resume<CHHapticAdvancedPatternPlayer>(atTime: Swift.Double): void;
    /**
     * Jumps to the specified offset time in playing the haptic.
     * @paramLabel toOffset
     */
    seek<CHHapticAdvancedPatternPlayer>(toOffset: Swift.Double): void;
    /**
     * A Boolean that determines whether the haptic repeats itself on completion.
     */
    loopEnabled: Swift.Bool
    /**
     * The time at which to end looping haptic playback.
     */
    loopEnd: Swift.Double
    /**
     * The playback rate of the haptic player.
     */
    playbackRate: Swift.Float
    /**
     * A Boolean that silences all haptic and audio output from the player when set to 
.
     */
    isMuted: Swift.Bool
    /**
     * A completion block that runs after the haptic finishes playing.
     */
    completionHandler: (param0: (Error))=> void
}