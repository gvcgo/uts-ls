import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';
import * as Swift from 'Swift';

/**
 * A configuration for defining bracketed photo captures in terms of bias relative to automatic exposure. 
 */
export class AVCaptureAutoExposureBracketedStillImageSettings extends AVFoundation.AVCaptureBracketedStillImageSettings{
    /**
     * Creates an 
 using the specified exposure target bias.
     * @paramLabel exposureTargetBias
     */
    static autoExposureSettings(exposureTargetBias: Swift.Float): AVCaptureAutoExposureBracketedStillImageSettings;
    /**
     * The exposure bias for the auto exposure bracketed settings
     */
    exposureTargetBias: Swift.Float
}