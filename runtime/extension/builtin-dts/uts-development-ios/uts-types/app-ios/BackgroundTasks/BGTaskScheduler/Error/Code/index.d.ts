export namespace BGTaskScheduler{
    export namespace Error{
        /**
         * An enumeration of the task scheduling errors.
         */
        export enum Code{
            unavailable,
            tooManyPendingTaskRequests,
            notPermitted,
        }
    }
}