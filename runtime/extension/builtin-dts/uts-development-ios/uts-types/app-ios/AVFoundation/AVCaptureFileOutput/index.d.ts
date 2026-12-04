import * as ObjectiveC from 'ObjectiveC';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';
import * as Foundation from 'Foundation';

/**
 * The abstract superclass for capture outputs that can record captured data to a file.
 */
export class AVCaptureFileOutput extends AVFoundation.AVCaptureOutput{
    /**
     * The URL to which output is directed.
     */
    outputFileURL: Foundation.URL
    /**
     * Starts recording media to the specified output URL.
     * @paramLabel to
     * @paramLabel recordingDelegate
     */
    startRecording(to: Foundation.URL, recordingDelegate: AVFoundation.AVCaptureFileOutputRecordingDelegate): void;
    /**
     * Tells the receiver to stop recording to the current file.
     */
    stopRecording(): void;
    /**
     * Indicates whether recording is in progress.
     */
    isRecording: Swift.Bool
    /**
     * Indicates the duration of the media recorded to the current output file.
     */
    recordedDuration: CoreMedia.CMTime
    /**
     * Indicates the size, in bytes, of the data recorded to the current output file.
     */
    recordedFileSize: Swift.Int64
    /**
     * The longest duration allowed for the recording.
     */
    maxRecordedDuration: CoreMedia.CMTime
    /**
     * The maximum size, in bytes, of the data that should be recorded by the receiver.
     */
    maxRecordedFileSize: Swift.Int64
    /**
     * The minimum amount of free space, in bytes, required for recording to continue on a given volume.
     */
    minFreeDiskSpaceLimit: Swift.Int64
}