import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as PHASE from 'PHASE';

/**
 * An object that manages competing sounds.
 */
export class PHASEDucker extends ObjectiveC.NSObject{
    /**
     * Creates an object that manages competing sounds.
     * @paramLabel engine
     * @paramLabel sourceGroups
     * @paramLabel targetGroups
     * @paramLabel gain
     * @paramLabel attackTime
     * @paramLabel releaseTime
     * @paramLabel attackCurve
     * @paramLabel releaseCurve
     */
    constructor(engine: PHASE.PHASEEngine, sourceGroups: Swift.Set<PHASE.PHASEGroup>, targetGroups: Swift.Set<PHASE.PHASEGroup>, gain: Swift.Double, attackTime: Swift.Double, releaseTime: Swift.Double, attackCurve: PHASE.PHASECurveType, releaseCurve: PHASE.PHASECurveType);
    /**
     * Instructs the ducker to begin altering sound.
     */
    activate(): void;
    /**
     * Stops the ducker from altering sound.
     */
    deactivate(): void;
    /**
     * The sounds that determine volume reduction.
     */
    sourceGroups: Swift.Set<PHASE.PHASEGroup>
    /**
     * The sounds that reduce in volume.
     */
    targetGroups: Swift.Set<PHASE.PHASEGroup>
    /**
     * A Boolean value that determines whether the ducker reduces sound.
     */
    isActive: Swift.Bool
    /**
     * The amount of volume reduction.
     */
    gain: Swift.Double
    /**
     * The amount of time for sound reduction to reach maximum strength.
     */
    attackTime: Swift.Double
    /**
     * The amount of time to transition from maximum sound reduction to no reduction.
     */
    releaseTime: Swift.Double
    /**
     * A mathematical curve that shapes transition progress as sound reduction begins.
     */
    attackCurve: PHASE.PHASECurveType
    /**
     * A mathematical curve that shapes transition progress as sound reduction ends.
     */
    releaseCurve: PHASE.PHASECurveType
    /**
     * A unique value for the ducker.
     */
    identifier: Swift.String
}