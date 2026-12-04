import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';
import * as Swift from 'Swift';

/**
 * An object that represents classification information that an image analysis request produces.
 */
export class VNClassificationObservation extends Vision.VNObservation{
    /**
     * Classification label identifying the type of observation.
     */
    identifier: Swift.String
    constructor();
    /**
     * A Boolean variable indicating whether the observation contains precision and recall curves.
     */
    hasPrecisionRecallCurve: Swift.Bool
    /**
     * Determines whether the observation for a specific precision has a minimum recall value.
     * @paramLabel _
     * @paramLabel forPrecision
     */
    hasMinimumRecall(param1: Swift.Float, forPrecision: Swift.Float): Swift.Bool;
    /**
     * Determines whether the observation for a specific recall has a minimum precision value.
     * @paramLabel _
     * @paramLabel forRecall
     */
    hasMinimumPrecision(param1: Swift.Float, forRecall: Swift.Float): Swift.Bool;
}