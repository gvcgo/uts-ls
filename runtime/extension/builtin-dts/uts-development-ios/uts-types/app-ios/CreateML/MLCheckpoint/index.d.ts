import * as Swift from 'Swift';
import * as CreateML from 'CreateML';
import * as Foundation from 'Foundation';

/**
 * The state of a model’s asynchronous training session at a specific point in
 
time during the feature extraction or training phase.
 */
export class MLCheckpoint{
    /**
     * The location of the checkpoint in the file system.
     */
    url: Foundation.URL
    /**
     * The training session’s phase when it created the checkpoint.
     */
    phase: CreateML.MLPhase
    /**
     * The iteration number of a training session’s phase when it created the
 
checkpoint.
     */
    iteration: Swift.Int
    /**
     * The time when the training session created the checkpoint.
     */
    date: Foundation.Date
    /**
     * Measurements of the model’s performance at the time the session saved
 
the checkpoint.
     */
    metrics: 
    /**
     * Creates a new checkpoint by decoding from the decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the checkpoint into the encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
}