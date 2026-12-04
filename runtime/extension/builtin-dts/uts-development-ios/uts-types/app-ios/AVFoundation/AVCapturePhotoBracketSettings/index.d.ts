import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A specification of the features and settings to use for a photo capture request that captures multiple images with varied settings.
 */
export class AVCapturePhotoBracketSettings extends AVFoundation.AVCapturePhotoSettings{
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel rawPixelFormatType
     * @paramLabel processedFormat
     * @paramLabel bracketedSettings
     */
    constructor(rawPixelFormatType: Swift.UInt32, processedFormat: , bracketedSettings: AVFoundation.AVCaptureBracketedStillImageSettings[]);
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel rawPixelFormatType
     * @paramLabel rawFileType
     * @paramLabel processedFormat
     * @paramLabel processedFileType
     * @paramLabel bracketedSettings
     */
    constructor(rawPixelFormatType: Swift.UInt32, rawFileType: AVFoundation.AVFileType, processedFormat: , processedFileType: AVFoundation.AVFileType, bracketedSettings: AVFoundation.AVCaptureBracketedStillImageSettings[]);
    /**
     * An array describing the number of and settings for images to produce in a bracketed capture.
     */
    bracketedSettings: AVFoundation.AVCaptureBracketedStillImageSettings[]
    /**
     * A Boolean value that specifies whether to stabilize the lens for the duration of the bracketed capture.
     */
    isLensStabilizationEnabled: Swift.Bool
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel format
     */
    constructor(format: );
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel rawPixelFormatType
     */
    constructor(rawPixelFormatType: Swift.UInt32);
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel rawPixelFormatType
     * @paramLabel processedFormat
     */
    constructor(rawPixelFormatType: Swift.UInt32, processedFormat: );
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel rawPixelFormatType
     * @paramLabel rawFileType
     * @paramLabel processedFormat
     * @paramLabel processedFileType
     */
    constructor(rawPixelFormatType: Swift.UInt32, rawFileType: AVFoundation.AVFileType, processedFormat: , processedFileType: AVFoundation.AVFileType);
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     * @paramLabel from
     */
    constructor(from: AVFoundation.AVCapturePhotoSettings);
    /**
     * Creates a photo settings object for the specified bracket of captures, in the specified formats. 
     */
    constructor();
}