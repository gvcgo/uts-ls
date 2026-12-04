import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWProtocolQUIC{
    /**
     * A QUIC application error code.
     */
    export class ApplicationError{
        /**
         * The QUIC application error code.
         */
        code: Swift.UInt64
        /**
         * The QUIC application error reason.
         */
        reason: Swift.String
        /**
         * Initializes a QUIC application error with an integer literal error code.
         * @paramLabel integerLiteral
         */
        constructor(integerLiteral: Swift.UInt64);
        /**
         * Initializes a QUIC application error with an integer literal error code.
         * @paramLabel code
         * @paramLabel reason
         */
        constructor(code: Swift.UInt64, reason: Swift.String);
    }
}