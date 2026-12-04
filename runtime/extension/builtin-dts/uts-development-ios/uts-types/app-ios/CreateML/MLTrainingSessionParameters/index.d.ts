import * as CreateML from 'CreateML';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * The configuration settings for a training session.
 */
export class MLTrainingSessionParameters{
    /**
     * The location in the file system where the session stores its progress.
     */
    sessionDirectory: Foundation.URL
    /**
     * The number of iterations the session completes before it reports its
 
progress.
     */
    reportInterval: Swift.Int
    /**
     * The number of iterations the session completes before it saves a
 
checkpoint.
     */
    checkpointInterval: Swift.Int
    /**
     * The total number of iterations for the session.
     */
    iterations: Swift.Int
    /**
     * Creates a set of parameters for a training session.
     * @paramLabel sessionDirectory
     * @paramLabel reportInterval
     * @paramLabel checkpointInterval
     * @paramLabel iterations
     */
    constructor(sessionDirectory: Foundation.URL, reportInterval: Swift.Int, checkpointInterval: Swift.Int, iterations: Swift.Int);
}