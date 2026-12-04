import * as Foundation from 'Foundation';

/**
 * An interface for objects that report progress using a single progress instance.
 */
export interface ProgressReporting<ProgressReporting> extends NSObjectProtocol{
    /**
     * The progress object returned by the class.
     */
    progress: Foundation.Progress
}