import * as CoreHaptics from 'CoreHaptics';
import * as Swift from 'Swift';

/**
 * A protocol that defines a standard pattern player capable of playing haptic patterns with fixed parameters.
 */
export interface CHHapticPatternPlayer<CHHapticPatternPlayer> extends NSObjectProtocol{
    /**
     * Starts playing the pattern at the specified time.
     * @paramLabel atTime
     */
    start<CHHapticPatternPlayer>(atTime: Swift.Double): void;
    /**
     * Stops playing the pattern at the specified time.
     * @paramLabel atTime
     */
    stop<CHHapticPatternPlayer>(atTime: Swift.Double): void;
    /**
     * Sends an array of haptic parameters, starting at the specified time.
     * @paramLabel _
     * @paramLabel atTime
     */
    sendParameters<CHHapticPatternPlayer>(param1: CoreHaptics.CHHapticDynamicParameter[], atTime: Swift.Double): void;
    /**
     * Schedules a parameter curve to begin transitioning a parameter at a certain time.
     * @paramLabel _
     * @paramLabel atTime
     */
    scheduleParameterCurve<CHHapticPatternPlayer>(param1: CoreHaptics.CHHapticParameterCurve, atTime: Swift.Double): void;
    /**
     * Stops the pattern player immediately and returns the specified error.
     */
    cancel<CHHapticPatternPlayer>(): void;
    /**
     * A Boolean that silences all haptic and audio output from the player when set to 
.
     */
    isMuted: Swift.Bool
}