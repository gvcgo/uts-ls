export * from "./PositionalResistiveStrengths"
export * from "./PositionalAmplitudes"
export * from "./Status"
export * from "./Mode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameController from 'GameController';

/**
 * A class that encapsulates the features of a DualSense adaptive trigger.
 */
export class GCDualSenseAdaptiveTrigger extends GameController.GCControllerButtonInput{
    /**
     * The current configuration of the adaptive trigger.
     */
    mode: GameController.GCDualSenseAdaptiveTrigger.Mode
    /**
     * The current status of the adaptive trigger and whether it’s applying effects.
     */
    status: GameController.GCDualSenseAdaptiveTrigger.Status
    /**
     * The position of the trigger’s arm.
     */
    armPosition: Swift.Float
    /**
     * Sets the mode to provide feedback when the user tilts the trigger between the start and the end positions.
     * @paramLabel startPosition
     * @paramLabel endPosition
     * @paramLabel startStrength
     * @paramLabel endStrength
     */
    setModeSlopeFeedback(startPosition: Swift.Float, endPosition: Swift.Float, startStrength: Swift.Float, endStrength: Swift.Float): void;
    /**
     * Sets the mode to provide feedback when the user depresses the trigger at the start position or at a greater value.
     * @paramLabel _
     * @paramLabel resistiveStrength
     */
    setModeFeedbackWithStartPosition(param1: Swift.Float, resistiveStrength: Swift.Float): void;
    /**
     * Sets the mode to provide feedback with the specified strengths for each possible trigger position.
     * @paramLabel resistiveStrengths
     */
    setModeFeedback(resistiveStrengths: GameController.GCDualSenseAdaptiveTrigger.PositionalResistiveStrengths): void;
    /**
     * Sets the mode to provide feedback when the user depresses the trigger between the start and the end positions.
     * @paramLabel _
     * @paramLabel endPosition
     * @paramLabel resistiveStrength
     */
    setModeWeaponWithStartPosition(param1: Swift.Float, endPosition: Swift.Float, resistiveStrength: Swift.Float): void;
    /**
     * Sets the mode to vibrate when the user depresses the trigger at the start position or at a greater value.
     * @paramLabel _
     * @paramLabel amplitude
     * @paramLabel frequency
     */
    setModeVibrationWithStartPosition(param1: Swift.Float, amplitude: Swift.Float, frequency: Swift.Float): void;
    /**
     * Sets the mode to vibrate with the specified amplitudes for each possible trigger position.
     * @paramLabel amplitudes
     * @paramLabel frequency
     */
    setModeVibration(amplitudes: GameController.GCDualSenseAdaptiveTrigger.PositionalAmplitudes, frequency: Swift.Float): void;
    /**
     * Sets the mode to off and stops any trigger effect.
     */
    setModeOff(): void;
    constructor();
    /**
     * The number of discrete control positions that the DualSense adaptive triggers support.
     */
    static discretePositionCount: Swift.Int
}