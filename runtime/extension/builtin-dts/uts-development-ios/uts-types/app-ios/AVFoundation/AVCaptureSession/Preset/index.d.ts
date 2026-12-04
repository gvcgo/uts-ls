import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

export namespace AVCaptureSession{
    /**
     * Presets that define standard configurations for a capture session.
     */
    export class Preset{
        /**
         * Creates a preset with a string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A preset suitable for capturing high-resolution photo quality output.
         */
        static photo: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing high-quality output.
         */
        static high: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing medium-quality output.
         */
        static medium: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing low-quality output.
         */
        static low: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing CIF quality (352 x 288 pixel) video output.
         */
        static cif352x288: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing VGA quality (640 x 480 pixel) video output.
         */
        static vga640x480: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing 720p quality (1280 x 720 pixel) video output.
         */
        static hd1280x720: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing 1080p-quality (1920 x 1080 pixels) video output.
         */
        static hd1920x1080: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing 2160p-quality (3840 x 2160 pixels) video output.
         */
        static hd4K3840x2160: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing 960 x 540 quality iFrame H.264 video at about 30 Mbits/sec with AAC audio.
         */
        static iFrame960x540: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset suitable for capturing 1280 x 720 quality iFrame H.264 video at about 40 Mbits/sec with AAC audio.
         */
        static iFrame1280x720: AVFoundation.AVCaptureSession.Preset
        /**
         * A preset that doesn’t specify audio and video output settings for a capture session.
         */
        static inputPriority: AVFoundation.AVCaptureSession.Preset
    }
}