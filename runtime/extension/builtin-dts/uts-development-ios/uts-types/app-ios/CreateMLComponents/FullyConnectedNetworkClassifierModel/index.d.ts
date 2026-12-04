import * as Swift from 'Swift';
import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';

export class FullyConnectedNetworkClassifierModel<Scalar, Label>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar, Label>(to: CoreML.MLShapedArray<Scalar>, eventHandler: (param0: (CreateMLComponents.Event))=> void): CreateMLComponents.ClassificationDistribution<Label>;
    /**
     * @paramLabel to
     */
    encode<Scalar, Label>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Scalar, Label>(from: Swift.Decoder);
    debugDescription: Swift.String
}