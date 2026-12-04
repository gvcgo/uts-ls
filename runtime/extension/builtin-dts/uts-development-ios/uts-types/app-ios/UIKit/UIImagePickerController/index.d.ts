export * from "./InfoKey"
export * from "./ImageURLExportPreset"
export * from "./CameraFlashMode"
export * from "./CameraDevice"
export * from "./CameraCaptureMode"
export * from "./QualityType"
export * from "./SourceType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A view controller that manages the system interfaces for taking pictures, recording movies, and choosing items from the user’s media library.
 */
export class UIImagePickerController extends UIKit.UINavigationController{
    /**
     * Queries whether the device supports picking media using the specified source type.
     * @paramLabel _
     */
    static isSourceTypeAvailable(param1: UIKit.UIImagePickerController.SourceType): Swift.Bool;
    /**
     * Retrieves the available media types for the specified source type.
     * @paramLabel for
     */
    static availableMediaTypes(_for: UIKit.UIImagePickerController.SourceType): Swift.String[];
    /**
     * Queries whether the specified camera is available.
     * @paramLabel _
     */
    static isCameraDeviceAvailable(param1: UIKit.UIImagePickerController.CameraDevice): Swift.Bool;
    /**
     * Queries whether the specified camera has flash illumination capability.
     * @paramLabel for
     */
    static isFlashAvailable(_for: UIKit.UIImagePickerController.CameraDevice): Swift.Bool;
    /**
     * Retrieves the capture modes supported by the specified camera device.
     * @paramLabel for
     */
    static availableCaptureModes(_for: UIKit.UIImagePickerController.CameraDevice): Foundation.NSNumber[];
    /**
     * The image picker’s delegate object.
     */
    delegate: 
    /**
     * The type of picker interface to be displayed by the controller.
     */
    sourceType: UIKit.UIImagePickerController.SourceType
    /**
     * An array that indicates the media types to be accessed by the media picker controller.
     */
    mediaTypes: Swift.String[]
    /**
     * A Boolean value that indicates whether the user is allowed to edit a selected still image or movie.
     */
    allowsEditing: Swift.Bool
    /**
     * The preset to use when preparing images for export to your app. 
     */
    imageExportPreset: UIKit.UIImagePickerController.ImageURLExportPreset
    /**
     * The maximum duration, in seconds, for a video recording.
     */
    videoMaximumDuration: Swift.Double
    /**
     * The video recording and transcoding quality.
     */
    videoQuality: UIKit.UIImagePickerController.QualityType
    /**
     * The preset to use when preparing video for export to your app. 
     */
    videoExportPreset: Swift.String
    /**
     * A Boolean value that indicates whether the image picker displays the default camera controls.
     */
    showsCameraControls: Swift.Bool
    /**
     * The view to display on top of the default image picker interface.
     */
    cameraOverlayView: UIKit.UIView
    /**
     * The transform to apply to the camera’s preview image.
     */
    cameraViewTransform: CoreFoundation.CGAffineTransform
    /**
     * Captures a still image using the camera.
     */
    takePicture(): void;
    /**
     * Starts video capture using the camera specified by the camera device property.
     */
    startVideoCapture(): Swift.Bool;
    /**
     * Stops video capture.
     */
    stopVideoCapture(): void;
    /**
     * The capture mode used by the camera.
     */
    cameraCaptureMode: UIKit.UIImagePickerController.CameraCaptureMode
    /**
     * The camera used by the image picker controller.
     */
    cameraDevice: UIKit.UIImagePickerController.CameraDevice
    /**
     * The flash mode used by the active camera.
     */
    cameraFlashMode: UIKit.UIImagePickerController.CameraFlashMode
    /**
     * @paramLabel navigationBarClass
     * @paramLabel toolbarClass
     */
    constructor(navigationBarClass: Swift.AnyObject.Type, toolbarClass: Swift.AnyObject.Type);
    /**
     * @paramLabel rootViewController
     */
    constructor(rootViewController: UIKit.UIViewController);
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}