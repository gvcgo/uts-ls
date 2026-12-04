import * as CreateMLComponents from 'CreateMLComponents';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

export class FullyConnectedNetworkRegressorModel<Scalar>{
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar>(to: CoreML.MLShapedArray<Scalar>, eventHandler: (param0: (CreateMLComponents.Event))=> void): Swift.Float;
    /**
     * @paramLabel to
     */
    encode<Scalar>(to: Swift.Encoder): void;
    /**
     * @paramLabel from
     */
    constructor<Scalar>(from: Swift.Decoder);
    debugDescription: Swift.String
}