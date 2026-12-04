import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * Methods for receiving sample buffers from, and monitoring the status of, a video data output.
 */
export interface AVCaptureVideoDataOutputSampleBufferDelegate<AVCaptureVideoDataOutputSampleBufferDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that a video frame was discarded.
     * @paramLabel _
     * @paramLabel didOutput
     * @paramLabel from
     */
    captureOutput<AVCaptureVideoDataOutputSampleBufferDelegate>(param1: AVFoundation.AVCaptureOutput, didOutput: CoreMedia.CMSampleBuffer, from: AVFoundation.AVCaptureConnection): void;
    /**
     * Notifies the delegate that a video frame was discarded.
     * @paramLabel _
     * @paramLabel didDrop
     * @paramLabel from
     */
    captureOutput<AVCaptureVideoDataOutputSampleBufferDelegate>(param1: AVFoundation.AVCaptureOutput, didDrop: CoreMedia.CMSampleBuffer, from: AVFoundation.AVCaptureConnection): void;
}