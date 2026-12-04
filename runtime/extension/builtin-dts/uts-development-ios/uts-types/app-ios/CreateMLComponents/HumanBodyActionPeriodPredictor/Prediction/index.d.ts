import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace HumanBodyActionPeriodPredictor{
    export class Prediction{
        period: Swift.Float
        periodicity: Swift.Float
        /**
         * @paramLabel period
         * @paramLabel periodicity
         */
        constructor(period: Swift.Float, periodicity: Swift.Float);
        /**
         * @paramLabel to
         */
        encode(to: Swift.Encoder): void;
        /**
         * @paramLabel from
         */
        constructor(from: Swift.Decoder);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}