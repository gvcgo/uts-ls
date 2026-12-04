import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as simd from 'simd';

/**
 * Information about the camera characteristics used to capture images and depth data.
 */
export class AVCameraCalibrationData extends ObjectiveC.NSObject{
    /**
     * A matrix relating a camera's internal properties to an ideal pinhole-camera model.
     */
    intrinsicMatrix: simd.simd_float3x3
    /**
     * The image dimensions to which the camera's intrinsic matrix values are relative.
     */
    intrinsicMatrixReferenceDimensions: CoreFoundation.CGSize
    /**
     * A matrix relating a camera's position and orientation to a world or scene coordinate system.
     */
    extrinsicMatrix: simd.simd_float4x3
    /**
     * The size, in millimeters, of one image pixel.
     */
    pixelSize: Swift.Float
    /**
     * A map of floating-point values describing radial distortions imparted by the camera lens, for use in rectifying camera images.
     */
    lensDistortionLookupTable: Foundation.Data
    /**
     * A map of floating-point values describing radial distortions for use in reapplying camera geometry to a rectified image.
     */
    inverseLensDistortionLookupTable: Foundation.Data
    /**
     * The offset of the distortion center of the camera lens from the top-left corner of the image.
     */
    lensDistortionCenter: CoreFoundation.CGPoint
}