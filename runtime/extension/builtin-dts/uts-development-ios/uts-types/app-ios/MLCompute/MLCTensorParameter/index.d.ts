import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MLCompute from 'MLCompute';

/**
 * A tensor parameter object.
 */
export class MLCTensorParameter extends ObjectiveC.NSObject{
    /**
     * The underlying tensor.
     */
    tensor: MLCompute.MLCTensor
    /**
     * A Boolean that indicates whether this tensor parameter is updatable.
     */
    isUpdatable: Swift.Bool
    /**
     * Creates a tensor parameter with the tensor and optimizer data you specify.
     * @paramLabel tensor
     */
    constructor(tensor: MLCompute.MLCTensor);
    /**
     * Creates a tensor parameter with the tensor and optimizer data you specify.
     * @paramLabel tensor
     * @paramLabel optimizerData
     */
    constructor(tensor: MLCompute.MLCTensor, optimizerData: MLCompute.MLCTensorData[]);
}