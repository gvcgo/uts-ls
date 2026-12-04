import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * The options available when making a prediction.
 */
export class MLPredictionOptions extends ObjectiveC.NSObject{
    /**
     * A Boolean value that indicates whether a prediction is computed using only the CPU.
     */
    usesCPUOnly: Swift.Bool
    /**
     * A dictionary of feature names and client-allocated buffers.
     */
    outputBackings: 
    constructor();
}