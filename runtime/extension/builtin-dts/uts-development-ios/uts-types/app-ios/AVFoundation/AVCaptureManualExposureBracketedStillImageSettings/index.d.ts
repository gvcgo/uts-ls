import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A configuration for defining bracketed photo captures in terms of specific exposure and ISO values.  
 */
export class AVCaptureManualExposureBracketedStillImageSettings extends AVFoundation.AVCaptureBracketedStillImageSettings{
    /**
     * Creates a configuration of still image settings using the specified exposure duration and ISO.
     * @paramLabel exposureDuration
     * @paramLabel iso
     */
    static manualExposureSettings(exposureDuration: CoreMedia.CMTime, iso: Swift.Float): AVCaptureManualExposureBracketedStillImageSettings;
    /**
     * The exposure duration for the still image.
     */
    exposureDuration: CoreMedia.CMTime
    /**
     * The ISO for the still image.
     */
    iso: Swift.Float
}