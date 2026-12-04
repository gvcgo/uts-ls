import * as ObjectiveC from 'ObjectiveC';

/**
 * An object that generates sample buffers in a batch.
 */
export class AVSampleBufferGeneratorBatch extends ObjectiveC.NSObject{
    /**
     * Loads sample data asynchronously for all sample buffers within a batch.
     * @paramLabel completionHandler
     */
    makeDataReady(completionHandler: (param0: (Error))=> void): void;
    /**
     * Loads sample data asynchronously for all sample buffers within a batch.
     */
    makeDataReady(): void;
    /**
     * Cancels any I/O for this batch.
     */
    cancel(): void;
}