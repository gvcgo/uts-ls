import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CreateML from 'CreateML';

/**
 * The current state of a model’s asynchronous training session.
 */
export class MLTrainingSession<Task>{
    /**
     * The parameters you used to create the training session.
     */
    parameters: CreateML.MLTrainingSessionParameters
    /**
     * The time when you created this training session.
     */
    date: Foundation.Date
    /**
     * The training session’s current state.
     */
    phase: CreateML.MLPhase
    /**
     * The iteration number of a training session’s phase.
     */
    iteration: Swift.Int
    /**
     * An array of checkpoints the training session has created so far.
     */
    checkpoints: CreateML.MLCheckpoint[]
    /**
     * Removes the checkpoints that satisfy your closure from the training
 
session.
     * @paramLabel _
     */
    removeCheckpoints<Task>(param1: (param0: (CreateML.MLCheckpoint))=> Swift.Bool): void;
    /**
     * Uses the features another session has already extracted from its
 
dataset.
     * @paramLabel from
     */
    reuseExtractedFeatures<Task>(from: CreateML.MLTrainingSession<Task>): void;
}