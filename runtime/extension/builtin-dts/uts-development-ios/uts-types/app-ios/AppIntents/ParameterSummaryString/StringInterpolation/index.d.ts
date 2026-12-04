import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export namespace ParameterSummaryString{
    export class StringInterpolation<Intent>{
        /**
         * @paramLabel literalCapacity
         * @paramLabel interpolationCount
         */
        constructor<Intent>(literalCapacity: Swift.Int, interpolationCount: Swift.Int);
        /**
         * @paramLabel _
         */
        appendLiteral<Intent>(param1: Swift.String): void;
        /**
         * @paramLabel _
         */
        appendInterpolation<Intent, ValueType, Subject>(param1: Subject): void;
    }
}