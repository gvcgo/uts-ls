import * as Foundation from 'Foundation';

export namespace CMSimpleQueue{
    /**
     * A structure that defines errors that queue operations can produce.
     */
    export class Error{
        /**
         * The system failed to allocate memory.
         */
        static allocationFailed: Foundation.NSError
        /**
         * You failed to pass a required parameter to a function.
         */
        static requiredParameterMissing: Foundation.NSError
        /**
         * You passed a parameter to a function that’s outside the range of allowed values.
         */
        static parameterOutOfRange: Foundation.NSError
        /**
         * An operation failed because the queue is full.
         */
        static queueIsFull: Foundation.NSError
    }
}