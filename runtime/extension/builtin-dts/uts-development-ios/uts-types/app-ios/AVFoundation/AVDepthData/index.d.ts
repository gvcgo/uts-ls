export * from "./Accuracy"
export * from "./Quality"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreVideo from 'CoreVideo';
import * as ImageIO from 'ImageIO';
import * as Swift from 'Swift';
import * as AVFoundation from 'AVFoundation';

/**
 * A container for per-pixel distance or disparity information captured by compatible camera devices.
 */
export class AVDepthData extends ObjectiveC.NSObject{
    /**
     * Creates a depth data object from depth information such as that found in an image file.
     * @paramLabel fromDictionaryRepresentation
     */
    constructor(fromDictionaryRepresentation: );
    /**
     * Returns a derivative depth data object by converting the depth data map to the specified data type. 
     * @paramLabel toDepthDataType
     */
    converting(toDepthDataType: Swift.UInt32): AVDepthData;
    /**
     * Returns a derivative depth data object by mirroring or rotating it to the specified orientation.
     * @paramLabel _
     */
    applyingExifOrientation(param1: ImageIO.CGImagePropertyOrientation): AVDepthData;
    /**
     * Returns a derivative depth data object by replacing the depth data map.
     * @paramLabel with
     */
    replacingDepthDataMap(_with: CoreVideo.CVBuffer): AVDepthData;
    /**
     * The list of depth data formats to which this depth data can be converted.
     */
    availableDepthDataTypes: Foundation.NSNumber[]
    /**
     * Returns a dictionary representation of the depth data suitable for writing into an image file.
     * @paramLabel forAuxiliaryDataType
     */
    dictionaryRepresentation(forAuxiliaryDataType: Swift.AutoreleasingUnsafeMutablePointer): ;
    /**
     * The pixel format of the depth data map.
     */
    depthDataType: Swift.UInt32
    /**
     * A pixel buffer containing the depth data's per-pixel depth or disparity data map.
     */
    depthDataMap: CoreVideo.CVBuffer
    /**
     * The overall quality of the depth map.
     */
    depthDataQuality: AVFoundation.AVDepthData.Quality
    /**
     * A Boolean value indicating whether the depth map contains temporally smoothed data.
     */
    isDepthDataFiltered: Swift.Bool
    /**
     * The general accuracy of depth data map values.
     */
    depthDataAccuracy: AVFoundation.AVDepthData.Accuracy
    /**
     * The imaging parameters with which this depth data was captured. 
     */
    cameraCalibrationData: AVFoundation.AVCameraCalibrationData
}