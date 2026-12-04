import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace LogisticRegressionClassifier{
    export class Configuration<Scalar, Label>{
        l2Penalty: Swift.Double
        l1Penalty: Swift.Double
        maximumIterations: Swift.Int
        stepSize: Swift.Double
        convergenceThreshold: Swift.Double
        constructor<Scalar, Label>();
        /**
         * @paramLabel into
         */
        hash<Scalar, Label>(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode<Scalar, Label>(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor<Scalar, Label>(from: Swift.Decoder);
    }
}