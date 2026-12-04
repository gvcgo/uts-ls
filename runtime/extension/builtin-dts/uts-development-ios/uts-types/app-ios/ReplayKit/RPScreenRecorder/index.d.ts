import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreMedia from 'CoreMedia';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ReplayKit from 'ReplayKit';

/**
 * The shared recorder object that provides the ability to record audio and video of your app.
 */
export class RPScreenRecorder extends ObjectiveC.NSObject{
    /**
     * Returns an app’s instance of the shared screen recorder.
     */
    static shared(): ReplayKit.RPScreenRecorder;
    /**
     * Starts recording the app’s audio and video.
     * @paramLabel withMicrophoneEnabled
     * @paramLabel handler
     */
    startRecording(withMicrophoneEnabled: Swift.Bool, handler: (param0: (Error))=> void): void;
    /**
     * Starts recording the app’s audio and video.
     * @paramLabel handler
     */
    startRecording(handler: (param0: (Error))=> void): void;
    /**
     * Stops the current recording and writes the movie to the specified output URL.
     * @paramLabel handler
     */
    stopRecording(handler: (param0: [ReplayKit.RPPreviewViewController, Error])=> void): void;
    /**
     * Stops the current recording and writes the movie to the specified output URL.
     * @paramLabel withOutput
     * @paramLabel completionHandler
     */
    stopRecording(withOutput: Foundation.URL, completionHandler: (param0: (Error))=> void): void;
    /**
     * Stops the current recording and writes the movie to the specified output URL.
     * @paramLabel withOutput
     */
    stopRecording(withOutput: Foundation.URL): void;
    /**
     * Discards the current recording.
     * @paramLabel handler
     */
    discardRecording(handler: (param0: void)=> void): void;
    /**
     * Starts screen and audio capture.
     * @paramLabel handler
     * @paramLabel completionHandler
     */
    startCapture(handler: (param0: [CoreMedia.CMSampleBuffer, ReplayKit.RPSampleBufferType, Error])=> void, completionHandler: (param0: (Error))=> void): void;
    /**
     * Starts screen and audio capture.
     * @paramLabel handler
     */
    startCapture(handler: (param0: [CoreMedia.CMSampleBuffer, ReplayKit.RPSampleBufferType, Error])=> void): void;
    /**
     * Stops screen capture
     * @paramLabel handler
     */
    stopCapture(handler: (param0: (Error))=> void): void;
    /**
     * Starts buffering a clip recording.
     * @paramLabel completionHandler
     */
    startClipBuffering(completionHandler: (param0: (Error))=> void): void;
    /**
     * Starts buffering a clip recording.
     */
    startClipBuffering(): void;
    /**
     * Stops buffering a clip recording.
     * @paramLabel completionHandler
     */
    stopClipBuffering(completionHandler: (param0: (Error))=> void): void;
    /**
     * Stops buffering a clip recording.
     */
    stopClipBuffering(): void;
    /**
     * Exports a clip recording to a file.
     * @paramLabel to
     * @paramLabel duration
     * @paramLabel completionHandler
     */
    exportClip(to: Foundation.URL, duration: Swift.Double, completionHandler: (param0: (Error))=> void): void;
    /**
     * Exports a clip recording to a file.
     * @paramLabel to
     * @paramLabel duration
     */
    exportClip(to: Foundation.URL, duration: Swift.Double): void;
    /**
     * The delegate for the screen recorder.
     */
    delegate: ReplayKit.RPScreenRecorderDelegate
    /**
     * A Boolean value that indicates whether the screen recorder is available for recording.
     */
    isAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether the app is currently recording.
     */
    isRecording: Swift.Bool
    /**
     * A Boolean value that indicates whether the microphone is currently enabled.
     */
    isMicrophoneEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the camera is currently enabled.
     */
    isCameraEnabled: Swift.Bool
    /**
     * The camera position to be used.
     */
    cameraPosition: ReplayKit.RPCameraPosition
    /**
     * A view containing the contents of the front-facing camera.
     */
    cameraPreviewView: UIKit.UIView
}