import * as Foundation from 'Foundation';

export namespace CMTimebase{
    /**
     * Constants that describe timebase errors.
     */
    export class Error{
        /**
         * A timebase error that indicates a missing parameter.
         */
        static missingRequiredParameter: Foundation.NSError
        /**
         * A timebase error that indicates a parameter isn’t valid.
         */
        static invalidParameter: Foundation.NSError
        /**
         * A timebase error that indicates the memory allocation fails.
         */
        static allocationFailed: Foundation.NSError
        /**
         * A timebase error that indicates the time interval is too short.
         */
        static timerIntervalTooShort: Foundation.NSError
        /**
         * A timebase error that indicates the system attempts to modify a read-only timebase.
         */
        static readOnly: Foundation.NSError
    }
}