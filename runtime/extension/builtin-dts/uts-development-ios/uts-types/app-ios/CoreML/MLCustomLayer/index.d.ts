import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as CoreML from 'CoreML';

/**
 * An interface that defines the behavior of a custom layer in your neural network model.
 */
export interface MLCustomLayer<MLCustomLayer>{
    /**
     * Initializes the custom layer implementation.
     * @paramLabel parameters
     */
    constructor<MLCustomLayer>(parameters: );
    /**
     * Assigns the weights for the connections within the layer.
     * @paramLabel _
     */
    setWeightData<MLCustomLayer>(param1: Foundation.Data[]): void;
    /**
     * Calculates the shapes of the output of this layer for the given input shapes.
     * @paramLabel forInputShapes
     */
    outputShapes<MLCustomLayer>(forInputShapes: Foundation.NSNumber[][]): Foundation.NSNumber[][];
    /**
     * Evaluates the custom layer with the given inputs.
     * @paramLabel inputs
     * @paramLabel outputs
     */
    evaluate<MLCustomLayer>(inputs: CoreML.MLMultiArray[], outputs: CoreML.MLMultiArray[]): void;
    /**
     * Encodes GPU commands to evaluate the custom layer.
     * @paramLabel commandBuffer
     * @paramLabel inputs
     * @paramLabel outputs
     */
    encode<MLCustomLayer>(commandBuffer: Metal.MTLCommandBuffer, inputs: Metal.MTLTexture[], outputs: Metal.MTLTexture[]): void;
}