import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A Core Animation layer that displays video from a camera device.
 */
export class AVCaptureVideoPreviewLayer extends QuartzCore.CALayer{
    /**
     * Creates a layer to preview the visual output of a capture session, without making connections to eligible video inputs.
     * @paramLabel session
     */
    constructor(session: AVFoundation.AVCaptureSession);
    /**
     * Creates a layer to preview the visual output of a capture session, without making connections to eligible video inputs.
     * @paramLabel sessionWithNoConnection
     */
    constructor(sessionWithNoConnection: AVFoundation.AVCaptureSession);
    /**
     * A capture session with visual output to preview.
     */
    session: AVFoundation.AVCaptureSession
    /**
     * Associates a session with the layer without automatically forming a connection to an eligible input port.
     * @paramLabel _
     */
    setSessionWithNoConnection(param1: AVFoundation.AVCaptureSession): void;
    /**
     * An object that describes the connection from the layer to a particular input port.
     */
    connection: AVFoundation.AVCaptureConnection
    /**
     * A value that indicates how the layer displays video content within its bounds.
     */
    videoGravity: AVFoundation.AVLayerVideoGravity
    /**
     * A Boolean value that indicates whether the layer is rendering video frames from its source.
     */
    isPreviewing: Swift.Bool
    /**
     * Converts a point from layer coordinates to the coordinate space of the capture device.
     * @paramLabel fromLayerPoint
     */
    captureDevicePointConverted(fromLayerPoint: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Converts a point from the coordinate space of the capture device to the coordinate space of the layer.
     * @paramLabel fromCaptureDevicePoint
     */
    layerPointConverted(fromCaptureDevicePoint: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Converts a rectangle from layer coordinates to the coordinate space of the metadata output.
     * @paramLabel fromLayerRect
     */
    metadataOutputRectConverted(fromLayerRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Converts a rectangle from metadata output coordinates to the coordinate space of the layer.
     * @paramLabel fromMetadataOutputRect
     */
    layerRectConverted(fromMetadataOutputRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Converts a metadata object’s visual properties to layer coordinates.
     * @paramLabel for
     */
    transformedMetadataObject(_for: AVFoundation.AVMetadataObject): AVFoundation.AVMetadataObject;
    /**
     * Creates a layer to preview the visual output of a capture session, without making connections to eligible video inputs.
     */
    constructor();
    /**
     * Creates a layer to preview the visual output of a capture session, without making connections to eligible video inputs.
     * @paramLabel layer
     */
    constructor(layer: any);
}