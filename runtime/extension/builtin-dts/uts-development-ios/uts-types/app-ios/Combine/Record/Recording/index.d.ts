import * as Swift from 'Swift';
import * as Combine from 'Combine';

export namespace Record{
    /**
     * A recorded sequence of outputs, followed by a completion value.
     */
    export class Recording<Output, Failure>{
        output: Output[]
        completion: Combine.Subscribers.Completion<Failure>
        constructor<Output, Failure>();
        /**
         * @paramLabel output
         * @paramLabel completion
         */
        constructor<Output, Failure>(output: Output[], completion: Combine.Subscribers.Completion<Failure>);
        /**
         * @paramLabel _
         */
        receive<Output, Failure>(param1: Output): void;
        /**
         * @paramLabel completion
         */
        receive<Output, Failure>(completion: Combine.Subscribers.Completion<Failure>): void;
        /**
         * @paramLabel from
         */
        constructor<Output, Failure>(from: Swift.Decoder);
        /**
         * @paramLabel into
         */
        encode<Output, Failure>(into: Swift.Encoder): void;
        /**
         * @paramLabel to
         */
        encode<Output, Failure>(to: Swift.Encoder): void;
    }
}