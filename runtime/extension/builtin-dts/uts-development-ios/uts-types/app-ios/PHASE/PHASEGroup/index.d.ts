import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * A container that shares audio parameters with a collection of sounds.
 */
export class PHASEGroup extends ObjectiveC.NSObject{
    /**
     * Creates a group with a unique name.
     * @paramLabel identifier
     */
    constructor(identifier: Swift.String);
    /**
     * Adds the group to the engine's dictionary.
     * @paramLabel engine
     */
    register(engine: PHASE.PHASEEngine): void;
    /**
     * Removes the group from the engine's dictionary.
     */
    unregisterFromEngine(): void;
    /**
     * Adjusts the volume of the sounds in a group gradually.
     * @paramLabel gain
     * @paramLabel duration
     * @paramLabel curveType
     */
    fadeGain(gain: Swift.Double, duration: Swift.Double, curveType: PHASE.PHASECurveType): void;
    /**
     * Adjusts the playback speed of the sounds in a group gradually.
     * @paramLabel rate
     * @paramLabel duration
     * @paramLabel curveType
     */
    fadeRate(rate: Swift.Double, duration: Swift.Double, curveType: PHASE.PHASECurveType): void;
    /**
     * Silences the group.
     */
    mute(): void;
    /**
     * Restores the group's volume.
     */
    unmute(): void;
    /**
     * Silences all other groups.
     */
    solo(): void;
    /**
     * Restores the other groups' volume.
     */
    unsolo(): void;
    /**
     * A unique name for the group.
     */
    identifier: Swift.String
    /**
     * Modifies the volume of the group's sounds.
     */
    gain: Swift.Double
    /**
     * The group’s playback speed.
     */
    rate: Swift.Double
    /**
     * A Boolean value that indicates whether the app silences the group.
     */
    isMuted: Swift.Bool
    /**
     * A Boolean value that indicates whether the app silences all groups other than this group.
     */
    isSoloed: Swift.Bool
}