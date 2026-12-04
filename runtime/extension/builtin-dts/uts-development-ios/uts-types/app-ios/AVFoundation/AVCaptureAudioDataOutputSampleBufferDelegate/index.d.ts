import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * Methods for receiving audio sample data from an audio capture.
 */
export interface AVCaptureAudioDataOutputSampleBufferDelegate<AVCaptureAudioDataOutputSampleBufferDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate that a sample buffer was written.
     * @paramLabel _
     * @paramLabel didOutput
     * @paramLabel from
     */
    captureOutput<AVCaptureAudioDataOutputSampleBufferDelegate>(param1: AVFoundation.AVCaptureOutput, didOutput: CoreMedia.CMSampleBuffer, from: AVFoundation.AVCaptureConnection): void;
}