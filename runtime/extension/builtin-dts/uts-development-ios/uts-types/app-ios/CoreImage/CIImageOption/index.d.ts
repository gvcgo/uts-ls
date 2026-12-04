import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

export class CIImageOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The key for a color space.
     */
    static colorSpace: CoreImage.CIImageOption
    static toneMapHDRtoSDR: CoreImage.CIImageOption
    /**
     * The key into the properties dictionary to indicate whether to use nearest-neighbor sampling.
     */
    static nearestSampling: CoreImage.CIImageOption
    /**
     * The key for image metadata properties.
     */
    static properties: CoreImage.CIImageOption
    /**
     * The key for transforming an image according to orientation metadata.
     */
    static applyOrientationProperty: CoreImage.CIImageOption
    /**
     * The key into the properties dictionary indicating whether to return an auxiliary depth image.
     */
    static auxiliaryDepth: CoreImage.CIImageOption
    /**
     * The key into the properties dictionary indicating whether to return an auxiliary disparity image.
     */
    static auxiliaryDisparity: CoreImage.CIImageOption
    /**
     * The key into the properties dictionary indicating whether to return auxiliary portrait effects matte.
     */
    static auxiliaryPortraitEffectsMatte: CoreImage.CIImageOption
    static auxiliarySemanticSegmentationSkinMatte: CoreImage.CIImageOption
    static auxiliarySemanticSegmentationHairMatte: CoreImage.CIImageOption
    static auxiliarySemanticSegmentationTeethMatte: CoreImage.CIImageOption
    static auxiliarySemanticSegmentationGlassesMatte: CoreImage.CIImageOption
    static auxiliarySemanticSegmentationSkyMatte: CoreImage.CIImageOption
    /**
     * A key for the image tiles size. The associated value is an 
 that contains
 objects for the dimensions of the image tiles requested from the image provider.
     */
    static providerTileSize: CoreImage.CIImageOption
    /**
     * A key for data needed by the image provider. The associated value is an object that contains the needed data.
     */
    static providerUserInfo: CoreImage.CIImageOption
}