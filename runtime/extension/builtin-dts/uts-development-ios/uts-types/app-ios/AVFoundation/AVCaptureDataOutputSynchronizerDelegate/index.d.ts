import * as AVFoundation from 'AVFoundation';

/**
 * Methods for receiving captured data from multiple capture outputs synchronized to the same timestamp.
 */
export interface AVCaptureDataOutputSynchronizerDelegate<AVCaptureDataOutputSynchronizerDelegate> extends NSObjectProtocol{
    /**
     * Provides a collection of synchronized capture data to the delegate.
     * @paramLabel _
     * @paramLabel didOutput
     */
    dataOutputSynchronizer<AVCaptureDataOutputSynchronizerDelegate>(param1: AVFoundation.AVCaptureDataOutputSynchronizer, didOutput: AVFoundation.AVCaptureSynchronizedDataCollection): void;
}