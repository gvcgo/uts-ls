import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * Methods for responding to events that occur while recording captured media to a file.
 */
export interface AVCaptureFileOutputRecordingDelegate<AVCaptureFileOutputRecordingDelegate> extends NSObjectProtocol{
    /**
     * Called whenever the output, at the request of the client, successfully resumes a file recording that was paused.
     * @paramLabel _
     * @paramLabel didStartRecordingTo
     * @paramLabel from
     */
    fileOutput<AVCaptureFileOutputRecordingDelegate>(param1: AVFoundation.AVCaptureFileOutput, didStartRecordingTo: Foundation.URL, from: AVFoundation.AVCaptureConnection[]): void;
    /**
     * Called whenever the output, at the request of the client, successfully resumes a file recording that was paused.
     * @paramLabel _
     * @paramLabel didFinishRecordingTo
     * @paramLabel from
     * @paramLabel error
     */
    fileOutput<AVCaptureFileOutputRecordingDelegate>(param1: AVFoundation.AVCaptureFileOutput, didFinishRecordingTo: Foundation.URL, from: AVFoundation.AVCaptureConnection[], error: Error): void;
}