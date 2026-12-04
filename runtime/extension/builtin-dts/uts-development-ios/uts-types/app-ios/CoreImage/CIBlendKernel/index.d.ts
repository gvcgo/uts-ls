import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A GPU-based image processing routine that is optimized for blending two images.
 */
export class CIBlendKernel extends CoreImage.CIColorKernel{
    /**
     * Creates a custom blend kernel from a program string.
     * @paramLabel source
     */
    constructor(source: Swift.String);
    /**
     * Creates a new image using the blend kernel and specified foreground and background images.
     * @paramLabel foreground
     * @paramLabel background
     */
    apply(foreground: CoreImage.CIImage, background: CoreImage.CIImage): CoreImage.CIImage;
    /**
     * Creates a new image using the blend kernel and specified foreground and background images.
     * @paramLabel foreground
     * @paramLabel background
     * @paramLabel colorSpace
     */
    apply(foreground: CoreImage.CIImage, background: CoreImage.CIImage, colorSpace: CoreGraphics.CGColorSpace): CoreImage.CIImage;
    /**
     * Creates a custom blend kernel from a program string.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data);
    /**
     * Creates a custom blend kernel from a program string.
     * @paramLabel functionName
     * @paramLabel fromMetalLibraryData
     * @paramLabel outputPixelFormat
     */
    constructor(functionName: Swift.String, fromMetalLibraryData: Foundation.Data, outputPixelFormat: CoreImage.CIFormat);
    /**
     * Creates a custom blend kernel from a program string.
     */
    constructor();
    /**
     * A blend kernel that adds color components to achieve a brightening effect.
     */
    static componentAdd: CoreImage.CIBlendKernel
    /**
     * A blend kernel that multiplies the color components of its input images.
     */
    static componentMultiply: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the minimum values of two input images.
     */
    static componentMin: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the maximum values of two input images.
     */
    static componentMax: CoreImage.CIBlendKernel
    /**
     * A blend kernel that returns a clear color.
     */
    static clear: CoreImage.CIBlendKernel
    /**
     * A blend kernel that returns the foreground input image.
     */
    static source: CoreImage.CIBlendKernel
    /**
     * A blend kernel that returns the background input image.
     */
    static destination: CoreImage.CIBlendKernel
    /**
     * A blend kernel that places the foreground image over the input background image.
     */
    static sourceOver: CoreImage.CIBlendKernel
    /**
     * A blend kernel that places the background image over the input foreground image.
     */
    static destinationOver: CoreImage.CIBlendKernel
    /**
     * A blend kernel that places the foreground over the background and crops based on the visibility of both.
     */
    static sourceIn: CoreImage.CIBlendKernel
    /**
     * A blend kernel that places the background over the foreground and crops based on the visibility of both.
     */
    static destinationIn: CoreImage.CIBlendKernel
    /**
     * A blend kernel that uses the foreground image to define what to take out of the background image.
     */
    static sourceOut: CoreImage.CIBlendKernel
    /**
     * A blend kernel that uses the background image to define what to take out of the foreground image.
     */
    static destinationOut: CoreImage.CIBlendKernel
    /**
     * A blend kernel that places the foreground over the background and crops based on the visibility of the background.
     */
    static sourceAtop: CoreImage.CIBlendKernel
    /**
     * A blend kernel that places the background over the foreground and crops based on the visibility of the foreground.
     */
    static destinationAtop: CoreImage.CIBlendKernel
    /**
     * A blend kernel that returns either the foreground or background image if the other contains a clear color.
     */
    static exclusiveOr: CoreImage.CIBlendKernel
    /**
     * A blend kernel that multiplies the background image sample color with the foreground image sample color.
     */
    static multiply: CoreImage.CIBlendKernel
    /**
     * A blend kernel that multiplies the inverse of the foreground image samples with the inverse of the background image samples.
     */
    static screen: CoreImage.CIBlendKernel
    /**
     * A blend kernel that either multiplies or screens the foreground image samples with the background image samples, depending on the background color.
     */
    static overlay: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the darker values of two input images.
     */
    static darken: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the lighter values of two input images.
     */
    static lighten: CoreImage.CIBlendKernel
    /**
     * A blend kernel that brightens the background image samples to reflect the foreground image samples.
     */
    static colorDodge: CoreImage.CIBlendKernel
    /**
     * A blend kernel that darkens the background image samples to reflect the foreground image samples.
     */
    static colorBurn: CoreImage.CIBlendKernel
    /**
     * A blend kernel that either multiplies or screens colors, depending on the source image sample color.
     */
    static hardLight: CoreImage.CIBlendKernel
    /**
     * A blend kernel that either darkens or lightens colors, depending on the foreground image sample color.
     */
    static softLight: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the difference between the background and foreground images.
     */
    static difference: CoreImage.CIBlendKernel
    /**
     * A blend kernel that produces an effect similar to difference blending but with lower contrast. 
     */
    static exclusion: CoreImage.CIBlendKernel
    /**
     * A blend kernel that uses the luminance and saturation values of the background image with the hue of the foreground image.
     */
    static hue: CoreImage.CIBlendKernel
    /**
     * A blend kernel that uses the luminance and hue values of the background image with the saturation of the foreground image.
     */
    static saturation: CoreImage.CIBlendKernel
    /**
     * A blend kernel that uses the luminance values of the background with the hue and saturation values of the foreground image.
     */
    static color: CoreImage.CIBlendKernel
    /**
     * A blend kernel that uses the hue and saturation of the background image with the luminance of the foreground image.
     */
    static luminosity: CoreImage.CIBlendKernel
    /**
     * A blend kernel that subtracts the background image sample color from the foreground image sample color.
     */
    static subtract: CoreImage.CIBlendKernel
    /**
     * A blend kernel that divides the background image sample color with the foreground image sample color.
     */
    static divide: CoreImage.CIBlendKernel
    /**
     * A blend kernel that darkens the background image samples to reflect the foreground image samples while also increasing contrast.
     */
    static linearBurn: CoreImage.CIBlendKernel
    /**
     * A blend kernel that lightens the background image samples to reflect the foreground image samples while also increasing contrast.
     */
    static linearDodge: CoreImage.CIBlendKernel
    /**
     * A blend kernel that burns or dodges colors by changing contrast, depending on the blend color. 
     */
    static vividLight: CoreImage.CIBlendKernel
    /**
     * A blend kernel that burns or dodges colors by changing brightness, depending on the blend color. 
     */
    static linearLight: CoreImage.CIBlendKernel
    /**
     * A blend kernel that conditionally replaces background image samples with source image samples depending on the brightness of the source image samples.
     */
    static pinLight: CoreImage.CIBlendKernel
    /**
     * A blend kernel that adds two images together, setting each color channel value to either 0 or 1.
     */
    static hardMix: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the darker color of two input images.
     */
    static darkerColor: CoreImage.CIBlendKernel
    /**
     * A blend kernel that creates an image using the lighter color of two input images.
     */
    static lighterColor: CoreImage.CIBlendKernel
}