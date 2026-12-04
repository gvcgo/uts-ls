import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as AVFoundation from 'AVFoundation';

/**
 * A capture output that records audio and provides access to audio sample buffers as they are recorded. 
 */
export class AVCaptureAudioDataOutput extends AVFoundation.AVCaptureOutput{
    /**
     * Creates an instance of audio data output.
     */
    constructor();
    /**
     * Sets the delegate that will accept captured buffers and the dispatch queue on which the delegate will be called.
     * @paramLabel _
     * @paramLabel queue
     */
    setSampleBufferDelegate(param1: AVFoundation.AVCaptureAudioDataOutputSampleBufferDelegate, queue: Dispatch.DispatchQueue): void;
    /**
     * The capture object’s delegate.
     */
    sampleBufferDelegate: AVFoundation.AVCaptureAudioDataOutputSampleBufferDelegate
    /**
     * The queue on which delegate callbacks are invoked
     */
    sampleBufferCallbackQueue: Dispatch.DispatchQueue
    /**
     * Specifies the recommended settings for use with an 
.
     * @paramLabel writingTo
     */
    recommendedAudioSettingsForAssetWriter(writingTo: AVFoundation.AVFileType): ;
}