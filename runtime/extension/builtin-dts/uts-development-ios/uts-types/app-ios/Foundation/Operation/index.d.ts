export * from "./QueuePriority"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * An abstract class that represents the code and data associated with a single task.
 */
export class Operation extends ObjectiveC.NSObject{
    /**
     * Begins the execution of the operation. 
     */
    start(): void;
    /**
     * Performs the receiver’s non-concurrent task.
     */
    main(): void;
    /**
     * A Boolean value indicating whether the operation has been cancelled
     */
    isCancelled: Swift.Bool
    /**
     * Advises the operation object that it should stop executing its task.
     */
    cancel(): void;
    /**
     * A Boolean value indicating whether the operation is currently executing. 
     */
    isExecuting: Swift.Bool
    /**
     * A Boolean value indicating whether the operation has finished executing its task.
     */
    isFinished: Swift.Bool
    /**
     * A Boolean value indicating whether the operation executes its task asynchronously.
     */
    isConcurrent: Swift.Bool
    /**
     * A Boolean value indicating whether the operation executes its task asynchronously.
     */
    isAsynchronous: Swift.Bool
    /**
     * A Boolean value indicating whether the operation can be performed now. 
     */
    isReady: Swift.Bool
    /**
     * Makes the receiver dependent on the completion of the specified operation.
     * @paramLabel _
     */
    addDependency(param1: Foundation.Operation): void;
    /**
     * Removes the receiver’s dependence on the specified operation.
     * @paramLabel _
     */
    removeDependency(param1: Foundation.Operation): void;
    /**
     * An array of the operation objects that must finish executing before the current object can begin executing.
     */
    dependencies: Foundation.Operation[]
    /**
     * The execution priority of the operation in an operation queue. 
     */
    queuePriority: Foundation.Operation.QueuePriority
    /**
     * The block to execute after the operation’s main task is completed.
     */
    completionBlock: (param0: void)=> void
    /**
     * Blocks execution of the current thread until the operation object finishes its task.
     */
    waitUntilFinished(): void;
    /**
     * The thread priority to use when executing the operation
     */
    threadPriority: Swift.Double
    /**
     * The relative amount of importance for granting system resources to the operation. 
     */
    qualityOfService: Foundation.QualityOfService
    /**
     * The name of the operation.
     */
    name: Swift.String
    constructor();
}