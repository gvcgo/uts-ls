export * from "./FileOperationKind"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * An object that conveys ongoing progress to the user for a specified task.
 */
export class Progress extends ObjectiveC.NSObject{
    /**
     * Returns the progress instance, if any.
     */
    static current(): Foundation.Progress;
    /**
     * Creates a progress instance for the specified progress object with a unit count that’s a portion of the containing object’s total unit count.
     * @paramLabel totalUnitCount
     */
    constructor(totalUnitCount: Swift.Int64);
    /**
     * Creates and returns a progress instance with the specified unit count that isn’t part of any existing progress tree.
     * @paramLabel totalUnitCount
     */
    static discreteProgress(totalUnitCount: Swift.Int64): Foundation.Progress;
    /**
     * Creates a progress instance for the specified progress object with a unit count that’s a portion of the containing object’s total unit count.
     * @paramLabel totalUnitCount
     * @paramLabel parent
     * @paramLabel pendingUnitCount
     */
    constructor(totalUnitCount: Swift.Int64, parent: Foundation.Progress, pendingUnitCount: Swift.Int64);
    /**
     * Creates a progress instance for the specified progress object with a unit count that’s a portion of the containing object’s total unit count.
     * @paramLabel parent
     * @paramLabel userInfo
     */
    constructor(parent: Foundation.Progress, userInfo: );
    /**
     * Sets the progress object as the current object of the current thread, and assigns the amount of work for the next suboperation progress object to perform.
     * @paramLabel withPendingUnitCount
     */
    becomeCurrent(withPendingUnitCount: Swift.Int64): void;
    /**
     * Restores the previous progress object to become the current progress object on the thread.
     */
    resignCurrent(): void;
    /**
     * Adds a process object as a suboperation of a progress tree.
     * @paramLabel _
     * @paramLabel withPendingUnitCount
     */
    addChild(param1: Foundation.Progress, withPendingUnitCount: Swift.Int64): void;
    /**
     * The total number of tracked units of work for the current progress.
     */
    totalUnitCount: Swift.Int64
    /**
     * The number of completed units of work for the current job.
     */
    completedUnitCount: Swift.Int64
    /**
     * A localized description of tracked progress for the receiver.
     */
    localizedDescription: Swift.String
    /**
     * A more specific localized description of tracked progress for the receiver.
     */
    localizedAdditionalDescription: Swift.String
    /**
     * A Boolean value that indicates whether the receiver is tracking work that you can cancel.
     */
    isCancellable: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver is tracking work that you can pause.
     */
    isPausable: Swift.Bool
    /**
     * A Boolean value that Indicates whether the receiver is tracking canceled work.
     */
    isCancelled: Swift.Bool
    /**
     * A Boolean value that indicates whether the receiver is tracking paused work.
     */
    isPaused: Swift.Bool
    /**
     * The block to invoke when canceling progress.
     */
    cancellationHandler: (param0: void)=> void
    /**
     * The block to invoke when pausing progress.
     */
    pausingHandler: (param0: void)=> void
    /**
     * The block to invoke when progress resumes.
     */
    resumingHandler: (param0: void)=> void
    /**
     * Sets a value in the user info dictionary.
     * @paramLabel _
     * @paramLabel forKey
     */
    setUserInfoObject(param1: any, forKey: Foundation.ProgressUserInfoKey): void;
    /**
     * A Boolean value that indicates whether the tracked progress is indeterminate.
     */
    isIndeterminate: Swift.Bool
    /**
     * The fraction of the overall work that the progress object completes, including work from its suboperations.
     */
    fractionCompleted: Swift.Double
    /**
     * A Boolean value that indicates the progress object is complete.
     */
    isFinished: Swift.Bool
    /**
     * Cancels progress tracking.
     */
    cancel(): void;
    /**
     * Pauses progress tracking.
     */
    pause(): void;
    /**
     * Resumes progress tracking.
     */
    resume(): void;
    /**
     * A dictionary of arbitrary values for the receiver.
     */
    userInfo: 
    /**
     * An object that represents the kind of progress for the progress object.
     */
    kind: Foundation.ProgressKind
    /**
     * The kind of file operation for the progress object.
     */
    fileOperationKind: Foundation.Progress.FileOperationKind
    /**
     * A URL that represents the file for the current progress object.
     */
    fileURL: Foundation.URL
    /**
     * Creates a progress instance for the specified progress object with a unit count that’s a portion of the containing object’s total unit count.
     */
    constructor();
    /**
     * A value that indicates the estimated amount of time remaining to complete the progress.
     */
    estimatedTimeRemaining: Swift.Double
    /**
     * A value that represents the speed of data processing, in bytes per second.
     */
    throughput: Swift.Int
    /**
     * The total number of files for a file progress object.
     */
    fileTotalCount: Swift.Int
    /**
     * The number of completed files for a file progress object.
     */
    fileCompletedCount: Swift.Int
    /**
     * @paramLabel withPendingUnitCount
     * @paramLabel using
     */
    performAsCurrent<ReturnType>(withPendingUnitCount: Swift.Int64, using: (param0: void)=> ReturnType): ReturnType;
}