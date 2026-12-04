import * as ObjectiveC from 'ObjectiveC';
import * as CoreML from 'CoreML';
import * as Swift from 'Swift';

/**
 * An abstract base class for machine learning tasks.
 */
export class MLTask extends ObjectiveC.NSObject{
    /**
     * A unique name of the task to distinguish it from all other tasks at runtime.
     */
    taskIdentifier: Swift.String
    /**
     * The current state of the machine learning task.
     */
    state: CoreML.MLTaskState
    /**
     * The underlying error if the task is in a failed state.
     */
    error: Error
    /**
     * Begins or resumes a machine learning task.
     */
    resume(): void;
    /**
     * Cancels a machine learning task before it completes.
     */
    cancel(): void;
}