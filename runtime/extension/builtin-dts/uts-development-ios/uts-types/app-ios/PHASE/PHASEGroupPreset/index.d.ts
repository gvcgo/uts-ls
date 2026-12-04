import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A collection of settings for groups.
 */
export class PHASEGroupPreset extends ObjectiveC.NSObject{
    /**
     * Creates a group preset with the designated engine, settings, and fade parameters.
     * @paramLabel engine
     * @paramLabel settings
     * @paramLabel timeToTarget
     * @paramLabel timeToReset
     */
    constructor(engine: PHASE.PHASEEngine, settings: , timeToTarget: Swift.Double, timeToReset: Swift.Double);
    /**
     * A dictionary with preset setting values and group objects as keys.
     */
    settings: 
    /**
     * A duration in which the engine fades the settings from their original value to their new value.
     */
    timeToTarget: Swift.Double
    /**
     * A duration in which the framework restores the group’s original state.
     */
    timeToReset: Swift.Double
    /**
     * Applies settings with an overriden fade duration.
     */
    activate(): void;
    /**
     * Applies settings with an overriden fade duration.
     * @paramLabel timeToTargetOverride
     */
    activate(timeToTargetOverride: Swift.Double): void;
    /**
     * Reverts settings for the preset’s groups using a timed adjustment.
     */
    deactivate(): void;
    /**
     * Reverts settings for the preset’s groups using a timed adjustment.
     * @paramLabel timeToResetOverride
     */
    deactivate(timeToResetOverride: Swift.Double): void;
}