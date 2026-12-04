import * as Foundation from 'Foundation';
import * as CoreMedia from 'CoreMedia';
import * as AVFoundation from 'AVFoundation';

/**
 * Methods for monitoring progress and receiving results from a photo capture output.
 */
export interface AVCapturePhotoCaptureDelegate<AVCapturePhotoCaptureDelegate> extends NSObjectProtocol{
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel willBeginCaptureFor
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, willBeginCaptureFor: AVFoundation.AVCaptureResolvedPhotoSettings): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel willCapturePhotoFor
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, willCapturePhotoFor: AVFoundation.AVCaptureResolvedPhotoSettings): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didCapturePhotoFor
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didCapturePhotoFor: AVFoundation.AVCaptureResolvedPhotoSettings): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didFinishProcessingPhoto
     * @paramLabel error
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didFinishProcessingPhoto: AVFoundation.AVCapturePhoto, error: Error): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didFinishProcessingPhoto
     * @paramLabel previewPhoto
     * @paramLabel resolvedSettings
     * @paramLabel bracketSettings
     * @paramLabel error
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didFinishProcessingPhoto: CoreMedia.CMSampleBuffer, previewPhoto: CoreMedia.CMSampleBuffer, resolvedSettings: AVFoundation.AVCaptureResolvedPhotoSettings, bracketSettings: AVFoundation.AVCaptureBracketedStillImageSettings, error: Error): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didFinishProcessingRawPhoto
     * @paramLabel previewPhoto
     * @paramLabel resolvedSettings
     * @paramLabel bracketSettings
     * @paramLabel error
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didFinishProcessingRawPhoto: CoreMedia.CMSampleBuffer, previewPhoto: CoreMedia.CMSampleBuffer, resolvedSettings: AVFoundation.AVCaptureResolvedPhotoSettings, bracketSettings: AVFoundation.AVCaptureBracketedStillImageSettings, error: Error): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didFinishRecordingLivePhotoMovieForEventualFileAt
     * @paramLabel resolvedSettings
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didFinishRecordingLivePhotoMovieForEventualFileAt: Foundation.URL, resolvedSettings: AVFoundation.AVCaptureResolvedPhotoSettings): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didFinishProcessingLivePhotoToMovieFileAt
     * @paramLabel duration
     * @paramLabel photoDisplayTime
     * @paramLabel resolvedSettings
     * @paramLabel error
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didFinishProcessingLivePhotoToMovieFileAt: Foundation.URL, duration: CoreMedia.CMTime, photoDisplayTime: CoreMedia.CMTime, resolvedSettings: AVFoundation.AVCaptureResolvedPhotoSettings, error: Error): void;
    /**
     * Provides the delegate a captured image in RAW format.
     * @paramLabel _
     * @paramLabel didFinishCaptureFor
     * @paramLabel error
     */
    photoOutput<AVCapturePhotoCaptureDelegate>(param1: AVFoundation.AVCapturePhotoOutput, didFinishCaptureFor: AVFoundation.AVCaptureResolvedPhotoSettings, error: Error): void;
}