import * as Foundation from 'Foundation';

export namespace CMSync{
    /**
     * Constants that describe syncing errors.
     */
    export class Error{
        /**
         * A sync error that indicates a missing parameter.
         */
        static missingRequiredParameter: Foundation.NSError
        /**
         * A sync error that indicates a parameter isn’t valid.
         */
        static invalidParameter: Foundation.NSError
        /**
         * A sync error that indicates the memory allocation fails.
         */
        static allocationFailed: Foundation.NSError
        /**
         * A sync error that indicates the rate must not be zero.
         */
        static rateMustBeNonZero: Foundation.NSError
    }
}