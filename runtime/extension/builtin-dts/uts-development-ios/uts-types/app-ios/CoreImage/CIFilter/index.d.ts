import * as ObjectiveC from 'ObjectiveC';
import * as CoreVideo from 'CoreVideo';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * An image processor that produces an image by manipulating one or more input images or by generating new image data.
 */
export class CIFilter extends ObjectiveC.NSObject{
    /**
     * Returns a 
 object that encapsulates the operations configured in the filter.
     */
    outputImage: CoreImage.CIImage
    /**
     * A name associated with a filter.
     */
    name: Swift.String
    /**
     * The names of all input parameters to the filter.
     */
    inputKeys: Swift.String[]
    /**
     * The names of all output parameters from the filter.
     */
    outputKeys: Swift.String[]
    /**
     * Sets all input values for a filter to default values.
     */
    setDefaults(): void;
    /**
     * A dictionary of key-value pairs that describe the filter.
     */
    attributes: 
    /**
     * Creates a filter from a Core Video pixel buffer.
     */
    constructor();
    /**
     * Creates a filter from a Core Video pixel buffer.
     * @paramLabel name
     */
    constructor(name: Swift.String);
    /**
     * Creates a filter from a Core Video pixel buffer.
     * @paramLabel name
     * @paramLabel parameters
     */
    constructor(name: Swift.String, parameters: );
    /**
     * Returns an array of all published filter names in the specified category.
     * @paramLabel inCategory
     */
    static filterNames(inCategory: Swift.String): Swift.String[];
    /**
     * Returns an array of all published filter names in the specified category.
     * @paramLabel inCategories
     */
    static filterNames(inCategories: Swift.String[]): Swift.String[];
    /**
     * Publishes a custom filter that is not packaged as an image unit.
     * @paramLabel _
     * @paramLabel constructor
     * @paramLabel classAttributes
     */
    static registerName(param1: Swift.String, constructor: CoreImage.CIFilterConstructor, classAttributes: ): void;
    /**
     * Returns  the localized name for the specified filter category.
     * @paramLabel forFilterName
     */
    static localizedName(forFilterName: Swift.String): Swift.String;
    /**
     * Returns  the localized name for the specified filter category.
     * @paramLabel forCategory
     */
    static localizedName(forCategory: Swift.String): Swift.String;
    /**
     * Returns the localized description of a filter for display in the user interface.
     * @paramLabel forFilterName
     */
    static localizedDescription(forFilterName: Swift.String): Swift.String;
    /**
     * Returns the location of the localized reference documentation that describes the filter. 
     * @paramLabel forFilterName
     */
    static localizedReferenceDocumentation(forFilterName: Swift.String): Foundation.URL;
    /**
     * Serializes filter parameters into XMP form that is suitable for embedding in an image.
     * @paramLabel from
     * @paramLabel inputImageExtent
     */
    static serializedXMP(from: CoreImage.CIFilter[], inputImageExtent: CoreFoundation.CGRect): Foundation.Data;
    /**
     * Returns an array of filter objects de-serialized from XMP data.
     * @paramLabel fromSerializedXMP
     * @paramLabel inputImageExtent
     * @paramLabel error
     */
    static filterArray(fromSerializedXMP: Foundation.Data, inputImageExtent: CoreFoundation.CGRect, error: Swift.AutoreleasingUnsafeMutablePointer): CoreImage.CIFilter[];
    /**
     * Creates a filter from a Core Video pixel buffer.
     * @paramLabel imageURL
     * @paramLabel options
     */
    constructor(imageURL: Foundation.URL, options: );
    /**
     * Creates a filter from a Core Video pixel buffer.
     * @paramLabel imageData
     * @paramLabel options
     */
    constructor(imageData: Foundation.Data, options: );
    /**
     * Creates a filter from a Core Video pixel buffer.
     * @paramLabel cvPixelBuffer
     * @paramLabel properties
     * @paramLabel options
     */
    constructor(cvPixelBuffer: CoreVideo.CVPixelBuffer, properties: , options: );
    static supportedRawCameraModels(): ;
}