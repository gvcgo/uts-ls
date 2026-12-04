import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';
import * as Swift from 'Swift';

/**
 * A layer that deactivates neurons randomly to avoid overfitting.
 */
export class MLCDropoutLayer extends MLCompute.MLCLayer{
    /**
     * The dropout rate you use for each element.
     */
    rate: Swift.Float
    /**
     * The seed you use to generate random numbers.
     */
    seed: Swift.Int
    /**
     * Creates a dropout layer with the probability rate and random number generator seed you specify.
     * @paramLabel rate
     * @paramLabel seed
     */
    constructor(rate: Swift.Float, seed: Swift.Int);
}