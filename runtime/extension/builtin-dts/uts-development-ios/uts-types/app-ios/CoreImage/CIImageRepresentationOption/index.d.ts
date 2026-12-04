import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

export class CIImageRepresentationOption{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * 
 dictionary key for image export methods to represent data as 
.
     */
    static avDepthData: CoreImage.CIImageRepresentationOption
    /**
     * 
 dictionary key for image export methods to output depth data.
     */
    static depthImage: CoreImage.CIImageRepresentationOption
    /**
     * 
 dictionary key for image export methods to output disparity data.
     */
    static disparityImage: CoreImage.CIImageRepresentationOption
    static avPortraitEffectsMatte: CoreImage.CIImageRepresentationOption
    static portraitEffectsMatteImage: CoreImage.CIImageRepresentationOption
    static avSemanticSegmentationMattes: CoreImage.CIImageRepresentationOption
    static semanticSegmentationSkinMatteImage: CoreImage.CIImageRepresentationOption
    static semanticSegmentationHairMatteImage: CoreImage.CIImageRepresentationOption
    static semanticSegmentationTeethMatteImage: CoreImage.CIImageRepresentationOption
    static semanticSegmentationGlassesMatteImage: CoreImage.CIImageRepresentationOption
    static semanticSegmentationSkyMatteImage: CoreImage.CIImageRepresentationOption
}