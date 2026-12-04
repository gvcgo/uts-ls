import * as VisionKit from 'VisionKit';
import * as Swift from 'Swift';

/**
 * An object that represents the results of analyzing an image, and provides the input for the Live Text interface object.
 */
export class ImageAnalysis{
    /**
     * The string that the text items in the image represent.
     */
    transcript: Swift.String
    /**
     * Returns a Boolean value that indicates whether the analysis finds the specified types in the image.
     * @paramLabel for
     */
    hasResults(_for: VisionKit.ImageAnalyzer.AnalysisTypes): Swift.Bool;
}