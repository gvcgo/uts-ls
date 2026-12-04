export * from "./SchedulerOptions"
export * from "./SchedulerTimeType"

import * as ObjectiveC from 'ObjectiveC';
import * as Combine from 'Combine';
import * as Dispatch from 'Dispatch';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A queue that regulates the execution of operations.
 */
export class OperationQueue extends ObjectiveC.NSObject{
    /**
     * An object that represents the total progress of the operations executing in the queue.
     */
    progress: Foundation.Progress
    /**
     * Wraps the specified block in an operation and adds it to the receiver.
     * @paramLabel _
     */
    addOperation(param1: Foundation.Operation): void;
    /**
     * Adds the specified operations to the queue.
     * @paramLabel _
     * @paramLabel waitUntilFinished
     */
    addOperations(param1: Foundation.Operation[], waitUntilFinished: Swift.Bool): void;
    /**
     * Wraps the specified block in an operation and adds it to the receiver.
     * @paramLabel _
     */
    addOperation(param1: (param0: void)=> void): void;
    /**
     * Invokes a block when the queue finishes all enqueued operations, and prevents subsequent operations from starting until the block has completed.
     * @paramLabel _
     */
    addBarrierBlock(param1: (param0: void)=> void): void;
    /**
     * The maximum number of queued operations that can run at the same time.
     */
    maxConcurrentOperationCount: Swift.Int
    /**
     * A Boolean value indicating whether the queue is actively scheduling operations for execution.
     */
    isSuspended: Swift.Bool
    /**
     * The name of the operation queue.
     */
    name: Swift.String
    /**
     * The default service level to apply to operations that the queue invokes.
     */
    qualityOfService: Foundation.QualityOfService
    /**
     * The dispatch queue that the operation queue uses to invoke operations.
     */
    underlyingQueue: Dispatch.DispatchQueue
    /**
     * Cancels all queued and executing operations.
     */
    cancelAllOperations(): void;
    /**
     * Blocks the current thread until all the receiver’s queued and executing operations finish executing.
     */
    waitUntilAllOperationsAreFinished(): void;
    /**
     * Returns the operation queue that launched the current operation.
     */
    static current: Foundation.OperationQueue
    /**
     * Returns the operation queue associated with the main thread. 
     */
    static main: Foundation.OperationQueue
    constructor();
    /**
     * The default maximum number of operations to invoke concurrently in a queue.
     */
    static defaultMaxConcurrentOperationCount: Swift.Int
    /**
     * The operations currently in the queue.
     */
    operations: Foundation.Operation[]
    /**
     * The number of operations currently in the queue.
     */
    operationCount: Swift.Int
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel options
     * @paramLabel _
     */
    schedule(options: Foundation.OperationQueue.SchedulerOptions, param2: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule(after: Foundation.OperationQueue.SchedulerTimeType, tolerance: Foundation.OperationQueue.SchedulerTimeType.Stride, options: Foundation.OperationQueue.SchedulerOptions, param4: (param0: void)=> void): void;
    /**
     * Performs the action at the next possible opportunity.
     * @paramLabel after
     * @paramLabel interval
     * @paramLabel tolerance
     * @paramLabel options
     * @paramLabel _
     */
    schedule(after: Foundation.OperationQueue.SchedulerTimeType, interval: Foundation.OperationQueue.SchedulerTimeType.Stride, tolerance: Foundation.OperationQueue.SchedulerTimeType.Stride, options: Foundation.OperationQueue.SchedulerOptions, param5: (param0: void)=> void): Combine.Cancellable;
    /**
     * The operation queue’s definition of the current moment in time.
     */
    now: Foundation.OperationQueue.SchedulerTimeType
    /**
     * The minimum tolerance the dispatch queue scheduler allows.
     */
    minimumTolerance: Foundation.OperationQueue.SchedulerTimeType.Stride
}