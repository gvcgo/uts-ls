import * as ObjectiveC from 'ObjectiveC';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';
import * as Swift from 'Swift';

/**
 * A description of a recursive neural network block or layer.
 */
export class MPSRNNDescriptor extends ObjectiveC.NSObject{
    inputFeatureChannels: Swift.Int
    outputFeatureChannels: Swift.Int
    useLayerInputUnitTransformMode: Swift.Bool
    useFloat32Weights: Swift.Bool
    layerSequenceDirection: MetalPerformanceShaders.MPSRNNSequenceDirection
    constructor();
}