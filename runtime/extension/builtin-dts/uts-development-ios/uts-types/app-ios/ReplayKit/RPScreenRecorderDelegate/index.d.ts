import * as ReplayKit from 'ReplayKit';

/**
 * The protocol you implement to receive notifications from the screen recorder.
 */
export interface RPScreenRecorderDelegate<RPScreenRecorderDelegate> extends NSObjectProtocol{
    /**
     * Indicates that the screen recording has stopped.
     * @paramLabel _
     * @paramLabel didStopRecordingWithError
     * @paramLabel previewViewController
     */
    screenRecorder<RPScreenRecorderDelegate>(param1: ReplayKit.RPScreenRecorder, didStopRecordingWithError: Error, previewViewController: ReplayKit.RPPreviewViewController): void;
    /**
     * Indicates that the screen recording has stopped.
     * @paramLabel _
     * @paramLabel didStopRecordingWith
     * @paramLabel error
     */
    screenRecorder<RPScreenRecorderDelegate>(param1: ReplayKit.RPScreenRecorder, didStopRecordingWith: ReplayKit.RPPreviewViewController, error: Error): void;
    /**
     * Indicates that the recorder has changed states between disabled and enabled.
     * @paramLabel _
     */
    screenRecorderDidChangeAvailability<RPScreenRecorderDelegate>(param1: ReplayKit.RPScreenRecorder): void;
}