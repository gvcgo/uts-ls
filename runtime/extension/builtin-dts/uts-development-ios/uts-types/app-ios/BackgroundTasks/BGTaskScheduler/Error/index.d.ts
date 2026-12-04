export * from "./Code"

import * as BackgroundTasks from 'BackgroundTasks';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace BGTaskScheduler{
    /**
     * The Errors for the 
 domain.
     */
    export class Error{
        _nsError: Foundation.NSError
        /**
         * Creates an error object.
         * @paramLabel _nsError
         */
        constructor(_nsError: Foundation.NSError);
        /**
         * The background tasks error domain as a string.
         */
        static errorDomain: Swift.String
        /**
         * A task scheduling error indicating that the app or extension can’t schedule background work.
         */
        static unavailable: BackgroundTasks.BGTaskScheduler.Error.Code
        /**
         * A task scheduling error indicating that there are too many pending tasks of the type requested.
         */
        static tooManyPendingTaskRequests: BackgroundTasks.BGTaskScheduler.Error.Code
        /**
         * A task scheduling error indicating the app isn’t permitted to launch the task.
         */
        static notPermitted: BackgroundTasks.BGTaskScheduler.Error.Code
    }
}