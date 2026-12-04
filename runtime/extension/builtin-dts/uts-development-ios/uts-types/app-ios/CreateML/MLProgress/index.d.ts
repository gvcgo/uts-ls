export * from "./Metric"

import * as Foundation from 'Foundation';
import * as CreateML from 'CreateML';
import * as Swift from 'Swift';

/**
 * A convenience type that exposes information about the progress of a training
 
session.
 */
export class MLProgress{
    /**
     * The time, in seconds, since the training session started.
     */
    elapsedTime: Swift.Double
    /**
     * The current phase of the training session.
     */
    phase: CreateML.MLPhase
    /**
     * The current number of files processed during a feature extraction phase,
 
or the completed iterations during a training phase.
     */
    itemCount: Swift.Int
    /**
     * The total number of files during a feature extraction phase, or total
 
iterations during a training phase.
     */
    totalItemCount: Swift.Int
    /**
     * Measurements of the model’s performance during the training or
 
evaluation phases of a training session.
     */
    metrics: 
    /**
     * Creates a progress instance by decoding from the given decoder.
     * @paramLabel phase
     */
    constructor(phase: CreateML.MLPhase);
    /**
     * Creates a progress instance by decoding from the given decoder.
     * @paramLabel progress
     */
    constructor(progress: Foundation.Progress);
    /**
     * Creates a progress instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes the progress value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * The key that accesses the elapsed time value.
     */
    static elapsedTimeKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the current phase value.
     */
    static phaseKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the current item count value.
     */
    static itemCountKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the total item count value.
     */
    static totalItemCountKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the training loss value.
     */
    static lossKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the content image loss value.
     */
    static contentLossKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the style image loss value.
     */
    static styleLossKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the training accuracy value.
     */
    static accuracyKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the validation loss value.
     */
    static validationLossKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the validation accuracy value.
     */
    static validationAccuracyKey: Foundation.ProgressUserInfoKey
    /**
     * The key that accesses the stylized image value.
     */
    static stylizedImageKey: Foundation.ProgressUserInfoKey
}