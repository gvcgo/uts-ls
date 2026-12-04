import * as ObjectiveC from 'ObjectiveC';
import * as MLCompute from 'MLCompute';

/**
 * A layer that estimates loss for the YOLO algorithm.
 */
export class MLCYOLOLossLayer extends MLCompute.MLCLossLayer{
    /**
     * The configuration object you use to create the YOLO loss layer.
     */
    yoloLossDescriptor: MLCompute.MLCYOLOLossDescriptor
    /**
     * Creates a YOLO loss layer with the descriptor you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCYOLOLossDescriptor);
    /**
     * Creates a YOLO loss layer with the descriptor you specify.
     * @paramLabel descriptor
     */
    constructor(descriptor: MLCompute.MLCLossDescriptor);
    /**
     * Creates a YOLO loss layer with the descriptor you specify.
     * @paramLabel descriptor
     * @paramLabel weights
     */
    constructor(descriptor: MLCompute.MLCLossDescriptor, weights: MLCompute.MLCTensor);
}