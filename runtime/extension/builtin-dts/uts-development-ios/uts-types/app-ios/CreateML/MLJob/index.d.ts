import * as Combine from 'Combine';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The representation of a model’s asynchronous training session you use to
 
monitor the session’s progress or terminate its execution.
 */
export class MLJob<Result>{
    /**
     * The date and time when the training session began.
     */
    startDate: Foundation.Date
    /**
     * The training session’s current progress.
     */
    progress: Foundation.Progress
    /**
     * A Boolean value that indicates whether you canceled the job.
     */
    isCanceled: Swift.Bool
    /**
     * A publisher that sends a checkpoint for each of the session’s checkpoint
 
intervals.
     */
    checkpoints: Combine.AnyPublisher<CreateML.MLCheckpoint, Swift.Never>
    /**
     * A publisher that provides a result when the training session has
 
finished.
     */
    result: Combine.AnyPublisher<Result, Error>
    /**
     * Phase publisher.
     */
    phase: Combine.AnyPublisher<CreateML.MLPhase, Swift.Never>
    /**
     * Stops the training session’s execution.
     */
    cancel<Result>(): void;
}