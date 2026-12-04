import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents a connection from a capture input to a capture output.
 */
export class AVCaptureConnection extends ObjectiveC.NSObject{
    /**
     * Initializes a capture connection to describe a connection between the specified input port and the specified video preview layer.
     * @paramLabel inputPorts
     * @paramLabel output
     */
    constructor(inputPorts: AVFoundation.AVCaptureInput.Port[], output: AVFoundation.AVCaptureOutput);
    /**
     * Initializes a capture connection to describe a connection between the specified input port and the specified video preview layer.
     * @paramLabel inputPort
     * @paramLabel videoPreviewLayer
     */
    constructor(inputPort: AVFoundation.AVCaptureInput.Port, videoPreviewLayer: AVFoundation.AVCaptureVideoPreviewLayer);
    /**
     * The connection’s input ports.
     */
    inputPorts: AVFoundation.AVCaptureInput.Port[]
    /**
     * The connection’s output port.
     */
    output: AVFoundation.AVCaptureOutput
    /**
     * The video preview layer associated with the connection.
     */
    videoPreviewLayer: AVFoundation.AVCaptureVideoPreviewLayer
    /**
     * Indicates whether the connection is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * Indicates whether the connection is active.
     */
    isActive: Swift.Bool
    /**
     * An array of audio channels that the connection provides.
     */
    audioChannels: AVFoundation.AVCaptureAudioChannel[]
    /**
     * A Boolean value that indicates whether the connection supports video mirroring.
     */
    isVideoMirroringSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether the video flowing through the connection should be mirrored about its vertical axis.
     */
    isVideoMirrored: Swift.Bool
    /**
     * A Boolean value that indicates whether the value of 
 can change based on configuration of the session.
     */
    automaticallyAdjustsVideoMirroring: Swift.Bool
    /**
     * A Boolean value that indicates whether the connection supports changing the orientation of the video.
     */
    isVideoOrientationSupported: Swift.Bool
    /**
     * Indicates whether to rotate the video flowing through the connection to a given orientation.
     */
    videoOrientation: AVFoundation.AVCaptureVideoOrientation
    /**
     * The maximum video scale and crop factor by the connection.
     */
    videoMaxScaleAndCropFactor: CoreGraphics.CGFloat
    /**
     * The current video scale and crop factor in use by the receiver.
     */
    videoScaleAndCropFactor: CoreGraphics.CGFloat
    /**
     * The stabilization mode most appropriate for use with the connection.
     */
    preferredVideoStabilizationMode: AVFoundation.AVCaptureVideoStabilizationMode
    /**
     * The stabilization mode currently active for the connection.
     */
    activeVideoStabilizationMode: AVFoundation.AVCaptureVideoStabilizationMode
    /**
     * A Boolean value that indicates whether this connection supports video stabilization.
     */
    isVideoStabilizationSupported: Swift.Bool
    /**
     * A Boolean value that indicates whether video stabilization is active for the connection. 
     */
    isVideoStabilizationEnabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the system should enable video stabilization when it is available.
     */
    enablesVideoStabilizationWhenAvailable: Swift.Bool
    /**
     * A Boolean value indicating whether the capture connection currently supports delivery of camera intrinsics information.
     */
    isCameraIntrinsicMatrixDeliverySupported: Swift.Bool
    /**
     * A Boolean value that specifies whether to configure the capture pipeline for delivery of camera intrinsics information. 
     */
    isCameraIntrinsicMatrixDeliveryEnabled: Swift.Bool
}