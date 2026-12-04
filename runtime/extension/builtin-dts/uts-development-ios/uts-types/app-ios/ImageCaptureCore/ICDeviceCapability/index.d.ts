import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * Constants that describe the capabilities of a camera.
 */
export class ICDeviceCapability{
    /**
     * Creates an ImageCaptureCore device capability.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The capability for the client to request to take a picture while the camera is connected.
     */
    static cameraDeviceCanTakePicture: ImageCaptureCore.ICDeviceCapability
    /**
     * The capability to capture a picture if the user presses the shutter release on the camera while the camera is connected.
     */
    static cameraDeviceCanTakePictureUsingShutterReleaseOnCamera: ImageCaptureCore.ICDeviceCapability
    /**
     * Indicates that the camera can delete a file at a time while it is connected.
     */
    static cameraDeviceCanDeleteOneFile: ImageCaptureCore.ICDeviceCapability
    /**
     * Indicates that the camera can delete all files in a single operation while it is connected.
     */
    static cameraDeviceCanDeleteAllFiles: ImageCaptureCore.ICDeviceCapability
    /**
     * Indicates that the camera can synchronize its date and time with that of the host computer.
     */
    static cameraDeviceCanSyncClock: ImageCaptureCore.ICDeviceCapability
    /**
     * Indicates that the host can upload files to the camera.
     */
    static cameraDeviceCanReceiveFile: ImageCaptureCore.ICDeviceCapability
    /**
     * Indicates that the camera can accept PTP commands.
     */
    static cameraDeviceCanAcceptPTPCommands: ImageCaptureCore.ICDeviceCapability
    static cameraDeviceSupportsHEIF: ImageCaptureCore.ICDeviceCapability
    /**
     * Indicates that the camera can eject or disconnect.
     */
    static canEjectOrDisconnect: ImageCaptureCore.ICDeviceCapability
}