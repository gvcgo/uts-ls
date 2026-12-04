export * from "./Code"

import * as Swift from 'Swift';
import * as MetricKit from 'MetricKit';
import * as Foundation from 'Foundation';

/**
 * Error domain for error handling of app metrics.
 */
export class MXError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    /**
     * Error domain for error values from app metrics.
     */
    static errorDomain: Swift.String
    /**
     * The task ID is a 
 value or exceeds the maximum 128 character length.
     */
    static launchTaskInvalidID: MetricKit.MXError.Code
    /**
     * Exceeded the maximum number of tasks.
     */
    static launchTaskMaxCount: MetricKit.MXError.Code
    /**
     * The start call was made too late.
     */
    static launchTaskPastDeadline: MetricKit.MXError.Code
    /**
     * A task with the same ID has already been started.
     */
    static launchTaskDuplicated: MetricKit.MXError.Code
    /**
     * The task hasn’t been started or has already been finished.
     */
    static launchTaskUnknown: MetricKit.MXError.Code
    /**
     * Internal failures happened inside the framework.
     */
    static launchTaskInternalFailure: MetricKit.MXError.Code
}