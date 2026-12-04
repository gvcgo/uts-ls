import * as Swift from 'Swift';
import * as Accelerate from 'Accelerate';

/**
 * A structure containing fully connected layer parameters.
 */
export class BNNSFullyConnectedLayerParameters{
    /**
     * Returns a new fully connected layer parameters structure.
     */
    constructor();
    /**
     * Returns a new fully connected layer parameters structure.
     * @paramLabel in_size
     * @paramLabel out_size
     * @paramLabel weights
     * @paramLabel bias
     * @paramLabel activation
     */
    constructor(in_size: Swift.Int, out_size: Swift.Int, weights: Accelerate.BNNSLayerData, bias: Accelerate.BNNSLayerData, activation: Accelerate.BNNSActivation);
    /**
     * Returns a new fully connected layer parameters structure.
     * @paramLabel in_size
     * @paramLabel out_size
     * @paramLabel weights
     */
    constructor(in_size: Swift.Int, out_size: Swift.Int, weights: Accelerate.BNNSLayerData);
}