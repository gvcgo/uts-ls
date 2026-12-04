import * as Foundation from 'Foundation';

export namespace CMClock{
    /**
     * Constants that describe clock errors.
     */
    export class Error{
        /**
         * An error that indicates a missing parameter the function requires.
         */
        static missingRequiredParameter: Foundation.NSError
        /**
         * An error that indicates an invalid parameter.
         */
        static invalidParameter: Foundation.NSError
        /**
         * An error that indicates the allocation fails.
         */
        static allocationFailed: Foundation.NSError
        /**
         * An error that indicates an operation the system doesn’t support. 
         */
        static unsupportedOperation: Foundation.NSError
    }
}