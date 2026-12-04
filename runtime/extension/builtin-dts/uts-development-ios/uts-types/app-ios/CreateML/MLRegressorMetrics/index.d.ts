import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * Metrics you use to evaluate a regressor’s performance.
 */
export class MLRegressorMetrics{
    /**
     * The underlying error present when the metrics are invalid.
     */
    error: Error
    /**
     * A Boolean value indicating whether the regressor model was able to
 
calculate metrics.
     */
    isValid: Swift.Bool
    /**
     * The largest absolute difference between the expected values and the
 
model’s predicted values during testing or training.
     */
    maximumError: Swift.Double
    /**
     * A common metric used to determine the deviation between correct and
 
predicted values.
     */
    rootMeanSquaredError: Swift.Double
    /**
     * Creates regressor metrics describing the quality of your model.
     * @paramLabel maximumError
     * @paramLabel rootMeanSquaredError
     */
    constructor(maximumError: Swift.Double, rootMeanSquaredError: Swift.Double);
    /**
     * A text representation of the regressor metrics.
     */
    description: Swift.String
    /**
     * A text representation of the regressor metrics that’s suitable for
 
output during debugging.
     */
    debugDescription: Swift.String
    /**
     * A description of the regressor metrics shown in a playground.
     */
    playgroundDescription: any
}