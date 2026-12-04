export * from "./StoppedReason"
export * from "./FinishedAction"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreHaptics from 'CoreHaptics';

/**
 * An object that represents the connection to the haptic server.
 */
export class CHHapticEngine extends ObjectiveC.NSObject{
    /**
     * Returns a device capability object that describes the device’s haptic support and limitations.
     */
    static capabilitiesForHardware(): CoreHaptics.CHHapticDeviceCapability;
    /**
     * The absolute time, in seconds, to use for scheduling haptic and audio events.
     */
    currentTime: Swift.Double
    /**
     * A closure the haptic engine calls when it stops due to external causes.
     */
    stoppedHandler: (param0: (CoreHaptics.CHHapticEngine.StoppedReason))=> void
    /**
     * A block that the haptic engine calls after recovering from a haptic server error.
     */
    resetHandler: (param0: void)=> void
    /**
     * A Boolean value that indicates whether the engine ignores audio events.
     */
    playsHapticsOnly: Swift.Bool
    /**
     * A Boolean value that indicates whether the engine ignores haptic events and plays audio events only.
     */
    playsAudioOnly: Swift.Bool
    /**
     * A Boolean value that indicates whether the engine mutes audio.
     */
    isMutedForAudio: Swift.Bool
    /**
     * A Boolean value that indicates whether the engine mutes haptics.
     */
    isMutedForHaptics: Swift.Bool
    /**
     * A Boolean value that indicates whether the haptic engine starts and stops automatically on request from one of its pattern players, or when idle.
     */
    isAutoShutdownEnabled: Swift.Bool
    /**
     * Creates a haptic engine from an audio session.
     */
    constructor();
    /**
     * Asynchronously starts the haptic engine.
     * @paramLabel completionHandler
     */
    start(completionHandler: (param0: (Error))=> void): void;
    /**
     * Asynchronously starts the haptic engine.
     */
    start(): void;
    /**
     * Asynchronously starts the haptic engine.
     */
    start(): void;
    /**
     * Asynchronously stops the haptic engine and executes the completion handler once the engine has stopped.
     * @paramLabel completionHandler
     */
    stop(completionHandler: (param0: (Error))=> void): void;
    /**
     * Asynchronously stops the haptic engine and executes the completion handler once the engine has stopped.
     */
    stop(): void;
    /**
     * Notifies you when all haptic pattern players have finished playing their haptic patterns.
     * @paramLabel finishedHandler
     */
    notifyWhenPlayersFinished(finishedHandler: (param0: (Error))=> CoreHaptics.CHHapticEngine.FinishedAction): void;
    /**
     * Creates a standard haptic pattern player from a haptic pattern.
     * @paramLabel with
     */
    makePlayer(_with: CoreHaptics.CHHapticPattern): CoreHaptics.CHHapticPatternPlayer;
    /**
     * Creates an advanced haptic pattern player from a haptic pattern.
     * @paramLabel with
     */
    makeAdvancedPlayer(_with: CoreHaptics.CHHapticPattern): CoreHaptics.CHHapticAdvancedPatternPlayer;
    /**
     * Registers an external audio to use as a custom waveform.
     * @paramLabel _
     * @paramLabel options
     */
    registerAudioResource(param1: Foundation.URL, options: ): Swift.Int;
    /**
     * Unregisters an external audio file that you previously registered with the engine.
     * @paramLabel _
     */
    unregisterAudioResource(param1: Swift.Int): void;
    /**
     * Plays a pattern from the specified data.
     * @paramLabel from
     */
    playPattern(from: Foundation.URL): void;
    /**
     * Plays a pattern from the specified data.
     * @paramLabel from
     */
    playPattern(from: Foundation.Data): void;
}