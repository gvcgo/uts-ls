import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreML from 'CoreML';

/**
 * The keys for the parameter dictionary in a model configuration or a model update context.
 */
export class MLParameterKey extends CoreML.MLKey{
    /**
     * The key you use to access the optimizer’s learning rate parameter.
     */
    static learningRate: CoreML.MLParameterKey
    /**
     * The key you use to access the stochastic gradient descent (SGD) optimizer’s momentum parameter.
     */
    static momentum: CoreML.MLParameterKey
    /**
     * The key you use to access the optimizer’s mini batch-size parameter.
     */
    static miniBatchSize: CoreML.MLParameterKey
    /**
     * The key you use to access the Adam optimizer’s first beta parameter.
     */
    static beta1: CoreML.MLParameterKey
    /**
     * The key you use to access the Adam optimizer’s second beta parameter.
     */
    static beta2: CoreML.MLParameterKey
    /**
     * The key you use to access the Adam optimizer’s epsilon parameter.
     */
    static eps: CoreML.MLParameterKey
    /**
     * The key you use to access the optimizer’s epochs parameter.
     */
    static epochs: CoreML.MLParameterKey
    /**
     * The key you use to access the shuffle parameter, a Boolean value that determines whether the model randomizes the data between epochs.
     */
    static shuffle: CoreML.MLParameterKey
    /**
     * The key you use to access the seed parameter that initializes the random number generator for the shuffle option.
     */
    static seed: CoreML.MLParameterKey
    /**
     * The key you use to access the number of neighbors that adjusts the affinity of a k-nearest-neighbor model.
     */
    static numberOfNeighbors: CoreML.MLParameterKey
    /**
     * The key you use to access the linked model’s filename.
     */
    static linkedModelFileName: CoreML.MLParameterKey
    /**
     * The key you use to access the linked model’s search path.
     */
    static linkedModelSearchPath: CoreML.MLParameterKey
    /**
     * The key you use to access the weights of a layer in a neural network model.
     */
    static weights: CoreML.MLParameterKey
    /**
     * The key you use to access the biases of a layer in a neural network model.
     */
    static biases: CoreML.MLParameterKey
    /**
     * Creates a copy of a parameter key and adds the scope to it.
     * @paramLabel to
     */
    scoped(to: Swift.String): CoreML.MLParameterKey;
}