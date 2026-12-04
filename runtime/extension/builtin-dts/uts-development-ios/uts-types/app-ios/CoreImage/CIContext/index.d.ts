import * as ObjectiveC from 'ObjectiveC';
import * as ImageIO from 'ImageIO';
import * as Foundation from 'Foundation';
import * as CoreVideo from 'CoreVideo';
import * as IOSurface from 'IOSurface';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as Metal from 'Metal';
import * as OpenGLES from 'OpenGLES';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreImage from 'CoreImage';

/**
 * An evaluation context for rendering image processing results and performing image analysis.
 */
export class CIContext extends ObjectiveC.NSObject{
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel cgContext
     * @paramLabel options
     */
    constructor(cgContext: CoreGraphics.CGContext, options: );
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel options
     */
    constructor(options: );
    /**
     * Creates a Core Image context using the specified Metal device and options.
     */
    constructor();
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel eaglContext
     */
    constructor(eaglContext: OpenGLES.EAGLContext);
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel eaglContext
     * @paramLabel options
     */
    constructor(eaglContext: OpenGLES.EAGLContext, options: );
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel mtlDevice
     */
    constructor(mtlDevice: Metal.MTLDevice);
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel mtlDevice
     * @paramLabel options
     */
    constructor(mtlDevice: Metal.MTLDevice, options: );
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel mtlCommandQueue
     */
    constructor(mtlCommandQueue: Metal.MTLCommandQueue);
    /**
     * Creates a Core Image context using the specified Metal device and options.
     * @paramLabel mtlCommandQueue
     * @paramLabel options
     */
    constructor(mtlCommandQueue: Metal.MTLCommandQueue, options: );
    /**
     * The working color space of the Core Image context.
     */
    workingColorSpace: CoreGraphics.CGColorSpace
    /**
     * The working pixel format of the Core Image context.
     */
    workingFormat: CoreImage.CIFormat
    /**
     * Renders a region of an image to a rectangle in the context destination.
     * @paramLabel _
     * @paramLabel in
     * @paramLabel from
     */
    draw(param1: CoreImage.CIImage, _in: CoreFoundation.CGRect, from: CoreFoundation.CGRect): void;
    /**
     * Renders a region of an image to a Metal texture.
     * @paramLabel _
     * @paramLabel toBitmap
     * @paramLabel rowBytes
     * @paramLabel bounds
     * @paramLabel format
     * @paramLabel colorSpace
     */
    render(param1: CoreImage.CIImage, toBitmap: Swift.UnsafeMutableRawPointer, rowBytes: Swift.Int, bounds: CoreFoundation.CGRect, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace): void;
    /**
     * Renders a region of an image to a Metal texture.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel bounds
     * @paramLabel colorSpace
     */
    render(param1: CoreImage.CIImage, to: IOSurface.IOSurfaceRef, bounds: CoreFoundation.CGRect, colorSpace: CoreGraphics.CGColorSpace): void;
    /**
     * Renders a region of an image to a Metal texture.
     * @paramLabel _
     * @paramLabel to
     */
    render(param1: CoreImage.CIImage, to: CoreVideo.CVBuffer): void;
    /**
     * Renders a region of an image to a Metal texture.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel bounds
     * @paramLabel colorSpace
     */
    render(param1: CoreImage.CIImage, to: CoreVideo.CVBuffer, bounds: CoreFoundation.CGRect, colorSpace: CoreGraphics.CGColorSpace): void;
    /**
     * Renders a region of an image to a Metal texture.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel commandBuffer
     * @paramLabel bounds
     * @paramLabel colorSpace
     */
    render(param1: CoreImage.CIImage, to: Metal.MTLTexture, commandBuffer: Metal.MTLCommandBuffer, bounds: CoreFoundation.CGRect, colorSpace: CoreGraphics.CGColorSpace): void;
    /**
     * Frees any cached data, such as temporary images, associated with the context and runs the garbage collector.
     */
    clearCaches(): void;
    /**
     * Returns the maximum size allowed for any image rendered into the context.
     */
    inputImageMaximumSize(): CoreFoundation.CGSize;
    /**
     * Returns the maximum size allowed for any image created by the context.
     */
    outputImageMaximumSize(): CoreFoundation.CGSize;
    /**
     * Creates a Quartz 2D image from a region of a Core Image image object with deferred rendering.
     * @paramLabel _
     * @paramLabel from
     */
    createCGImage(param1: CoreImage.CIImage, from: CoreFoundation.CGRect): CoreGraphics.CGImage;
    /**
     * Creates a Quartz 2D image from a region of a Core Image image object with deferred rendering.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel format
     * @paramLabel colorSpace
     */
    createCGImage(param1: CoreImage.CIImage, from: CoreFoundation.CGRect, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace): CoreGraphics.CGImage;
    /**
     * Creates a Quartz 2D image from a region of a Core Image image object with deferred rendering.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel deferred
     */
    createCGImage(param1: CoreImage.CIImage, from: CoreFoundation.CGRect, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, deferred: Swift.Bool): CoreGraphics.CGImage;
    /**
     * Renders the image and exports the resulting image data in TIFF format.
     * @paramLabel of
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    tiffRepresentation(of: CoreImage.CIImage, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: ): Foundation.Data;
    /**
     * Renders the image and exports the resulting image data in JPEG format.
     * @paramLabel of
     * @paramLabel colorSpace
     * @paramLabel options
     */
    jpegRepresentation(of: CoreImage.CIImage, colorSpace: CoreGraphics.CGColorSpace, options: ): Foundation.Data;
    /**
     * Renders the image and exports the resulting image data in HEIF format.
     * @paramLabel of
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    heifRepresentation(of: CoreImage.CIImage, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: ): Foundation.Data;
    /**
     * @paramLabel of
     * @paramLabel colorSpace
     * @paramLabel options
     */
    heif10Representation(of: CoreImage.CIImage, colorSpace: CoreGraphics.CGColorSpace, options: ): Foundation.Data;
    /**
     * Renders the image and exports the resulting image data in PNG format.
     * @paramLabel of
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    pngRepresentation(of: CoreImage.CIImage, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: ): Foundation.Data;
    /**
     * Renders the image and exports the resulting image data as a file in TIFF format.
     * @paramLabel of
     * @paramLabel to
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    writeTIFFRepresentation(of: CoreImage.CIImage, to: Foundation.URL, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: ): void;
    /**
     * Renders the image and exports the resulting image data as a file in PNG format.
     * @paramLabel of
     * @paramLabel to
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    writePNGRepresentation(of: CoreImage.CIImage, to: Foundation.URL, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: ): void;
    /**
     * Renders the image and exports the resulting image data as a file in JPEG format.
     * @paramLabel of
     * @paramLabel to
     * @paramLabel colorSpace
     * @paramLabel options
     */
    writeJPEGRepresentation(of: CoreImage.CIImage, to: Foundation.URL, colorSpace: CoreGraphics.CGColorSpace, options: ): void;
    /**
     * Renders the image and exports the resulting image data as a file in HEIF format.
     * @paramLabel of
     * @paramLabel to
     * @paramLabel format
     * @paramLabel colorSpace
     * @paramLabel options
     */
    writeHEIFRepresentation(of: CoreImage.CIImage, to: Foundation.URL, format: CoreImage.CIFormat, colorSpace: CoreGraphics.CGColorSpace, options: ): void;
    /**
     * @paramLabel of
     * @paramLabel to
     * @paramLabel colorSpace
     * @paramLabel options
     */
    writeHEIF10Representation(of: CoreImage.CIImage, to: Foundation.URL, colorSpace: CoreGraphics.CGColorSpace, options: ): void;
    /**
     * @paramLabel forImageURL
     * @paramLabel options
     */
    depthBlurEffectFilter(forImageURL: Foundation.URL, options: ): CoreImage.CIFilter;
    /**
     * @paramLabel forImageData
     * @paramLabel options
     */
    depthBlurEffectFilter(forImageData: Foundation.Data, options: ): CoreImage.CIFilter;
    /**
     * @paramLabel for
     * @paramLabel disparityImage
     * @paramLabel portraitEffectsMatte
     * @paramLabel orientation
     * @paramLabel options
     */
    depthBlurEffectFilter(_for: CoreImage.CIImage, disparityImage: CoreImage.CIImage, portraitEffectsMatte: CoreImage.CIImage, orientation: ImageIO.CGImagePropertyOrientation, options: ): CoreImage.CIFilter;
    /**
     * @paramLabel for
     * @paramLabel disparityImage
     * @paramLabel portraitEffectsMatte
     * @paramLabel hairSemanticSegmentation
     * @paramLabel orientation
     * @paramLabel options
     */
    depthBlurEffectFilter(_for: CoreImage.CIImage, disparityImage: CoreImage.CIImage, portraitEffectsMatte: CoreImage.CIImage, hairSemanticSegmentation: CoreImage.CIImage, orientation: ImageIO.CGImagePropertyOrientation, options: ): CoreImage.CIFilter;
    /**
     * @paramLabel for
     * @paramLabel disparityImage
     * @paramLabel portraitEffectsMatte
     * @paramLabel hairSemanticSegmentation
     * @paramLabel glassesMatte
     * @paramLabel gainMap
     * @paramLabel orientation
     * @paramLabel options
     */
    depthBlurEffectFilter(_for: CoreImage.CIImage, disparityImage: CoreImage.CIImage, portraitEffectsMatte: CoreImage.CIImage, hairSemanticSegmentation: CoreImage.CIImage, glassesMatte: CoreImage.CIImage, gainMap: CoreImage.CIImage, orientation: ImageIO.CGImagePropertyOrientation, options: ): CoreImage.CIFilter;
    /**
     * Renders an image to a destination so that point (0, 0) of the image maps to point (0, 0) of the destination.
     * @paramLabel toRender
     * @paramLabel from
     * @paramLabel to
     * @paramLabel at
     */
    startTask(toRender: CoreImage.CIImage, from: CoreFoundation.CGRect, to: CoreImage.CIRenderDestination, at: CoreFoundation.CGPoint): CoreImage.CIRenderTask;
    /**
     * Renders an image to a destination so that point (0, 0) of the image maps to point (0, 0) of the destination.
     * @paramLabel toRender
     * @paramLabel to
     */
    startTask(toRender: CoreImage.CIImage, to: CoreImage.CIRenderDestination): CoreImage.CIRenderTask;
    /**
     * An optional call to warm up a 
 so that subsequent calls to render with the same arguments run more efficiently.
     * @paramLabel _
     * @paramLabel from
     * @paramLabel to
     * @paramLabel at
     */
    prepareRender(param1: CoreImage.CIImage, from: CoreFoundation.CGRect, to: CoreImage.CIRenderDestination, at: CoreFoundation.CGPoint): void;
    /**
     * Renders an image to a destination so that point (0, 0) of the image maps to point (0, 0) of the destination.
     * @paramLabel toClear
     */
    startTask(toClear: CoreImage.CIRenderDestination): CoreImage.CIRenderTask;
}