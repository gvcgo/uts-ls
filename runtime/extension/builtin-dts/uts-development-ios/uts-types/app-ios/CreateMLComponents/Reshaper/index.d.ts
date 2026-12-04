import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export class Reshaper<Scalar>{
    shape: Swift.Int[]
    /**
     * @paramLabel shape
     */
    constructor<Scalar>(shape: Swift.Int[]);
    /**
     * @paramLabel to
     * @paramLabel eventHandler
     */
    applied<Scalar>(to: CoreML.MLShapedArray<Scalar>, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreML.MLShapedArray<Scalar>;
    /**
     * @paramLabel _
     * @paramLabel eventHandler
     */
    applied<Scalar, S>(param1: S, eventHandler: (param0: (CreateMLComponents.Event))=> void): CoreML.MLShapedArray<Scalar>[];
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