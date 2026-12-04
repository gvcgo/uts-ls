import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as AVFoundation from 'AVFoundation';

export namespace ARConfiguration{
    /**
     * A video size and frame rate specification for use with an AR session.
     */
    export class VideoFormat extends ObjectiveC.NSObject{
        /**
         * The position of the capture device.
         */
        captureDevicePosition: AVFoundation.AVCaptureDevice.Position
        /**
         * The camera that supplies the video format.
         */
        captureDeviceType: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * The size, in pixels, of video images captured in the session.
         */
        imageResolution: CoreFoundation.CGSize
        /**
         * The rate at which the session captures video and provides AR frame information.
         */
        framesPerSecond: Swift.Int
        isRecommendedForHighResolutionFrameCapturing: Swift.Bool
        isVideoHDRSupported: Swift.Bool
    }
}