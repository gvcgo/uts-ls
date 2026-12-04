import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreImage from 'CoreImage';

/**
 * The abstract class you extend to create custom image processors that can integrate with Core Image workflows.
 */
export class CIImageProcessorKernel extends ObjectiveC.NSObject{
    /**
     * Method to override for customizing the kernel's image processing.
     * @paramLabel with
     * @paramLabel arguments
     * @paramLabel output
     */
    static process(_with: CoreImage.CIImageProcessorInput[], arguments: , output: CoreImage.CIImageProcessorOutput): void;
    /**
     * Method to override for determining specific region of input image required to process in rendering a specified region of the output image.
     * @paramLabel forInput
     * @paramLabel arguments
     * @paramLabel outputRect
     */
    static roi(forInput: Swift.Int32, arguments: , outputRect: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Method to override for returning the image processing kernel's input pixel format.
     * @paramLabel at
     */
    static formatForInput(at: Swift.Int32): CoreImage.CIFormat;
    /**
     * The processor's output pixel format.
     */
    static outputFormat: CoreImage.CIFormat
    /**
     * Boolean determining whether or not processor outputs an opaque image.
     */
    static outputIsOpaque: Swift.Bool
    /**
     * Tells whether or not processor input should be synchronized for CPU access.
     */
    static synchronizeInputs: Swift.Bool
    /**
     * Method to override when applying a custom image processor kernel to an image and returning the result.
     * @paramLabel withExtent
     * @paramLabel inputs
     * @paramLabel arguments
     */
    static apply(withExtent: CoreFoundation.CGRect, inputs: CoreImage.CIImage[], arguments: ): CoreImage.CIImage;
    constructor();
}