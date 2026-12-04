import * as CoreML from 'CoreML';
import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace LinearRegressor{
    export class Configuration<Scalar>{
        l2Penalty: Swift.Double
        l1Penalty: Swift.Double
        maximumIterations: Swift.Int
        stepSize: Swift.Double
        convergenceThreshold: Swift.Double
        constructor<Scalar>();
        /**
         * @paramLabel into
         */
        hash<Scalar>(into: Swift.Hasher): void;
        /**
         * @paramLabel to
         */
        encode<Scalar>(to: Swift.Encoder): void;
        hashValue: Swift.Int
        /**
         * @paramLabel from
         */
        constructor<Scalar>(from: Swift.Decoder);
    }
}