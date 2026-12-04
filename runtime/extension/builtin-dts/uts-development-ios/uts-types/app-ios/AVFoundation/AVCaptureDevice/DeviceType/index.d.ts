import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureDevice{
    /**
     * A structure that defines the device types the framework supports.
     */
    export class DeviceType{
        /**
         * Creates a capture device type with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A built-in microphone.
         */
        static builtInMicrophone: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A built-in wide-angle camera.
         */
        static builtInWideAngleCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A built-in camera device with a longer focal length than the wide-angle camera.
         */
        static builtInTelephotoCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A built-in camera with a shorter focal length than that of the wide-angle camera.
         */
        static builtInUltraWideCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A device that consists of a wide-angle and telephoto camera.
         */
        static builtInDualCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A device that consists of two cameras of fixed focal length, one ultrawide angle and one wide angle.
         */
        static builtInDualWideCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A device that consists of three cameras of fixed focal length, one ultrawide angle, one wide angle, and one telephoto.
         */
        static builtInTripleCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A device that consists of two cameras, one Infrared and one YUV.
         */
        static builtInTrueDepthCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A device that consists of two cameras, one LiDAR and one YUV.
         */
        static builtInLiDARDepthCamera: AVFoundation.AVCaptureDevice.DeviceType
        /**
         * A built-in dual camera device.
         */
        static builtInDuoCamera: AVFoundation.AVCaptureDevice.DeviceType
    }
}