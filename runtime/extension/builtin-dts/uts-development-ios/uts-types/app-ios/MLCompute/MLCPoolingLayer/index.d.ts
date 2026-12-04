import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that summarizes the average presence of a feature.
 */
export class MLCPoolingLayer extends MLCompute.MLCLayer{
    /**
     * The configuration object you use to create the pooling layer.
     */
    descriptor: MLCompute.MLCPoolingDescriptor
    /**
     * Creates a pooling layer with the descriptor you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCPoolingDescriptor);
}