import * as ObjectiveC from 'ObjectiveC';
import * as AssetsLibrary from 'AssetsLibrary';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';

/**
 * An 
 object encapsulates one of the representations of a given 
 object.
 */
export class ALAssetRepresentation extends ObjectiveC.NSObject{
    /**
     * Returns the representation's UTI.
     */
    uti(): Swift.String;
    /**
     * Returns the representation’s dimensions.
     */
    dimensions(): CoreFoundation.CGSize;
    /**
     * Returns the size in bytes of the file for the representation.
     */
    size(): Swift.Int64;
    /**
     * Copies a specified range of bytes into a given buffer.
     * @paramLabel _
     * @paramLabel fromOffset
     * @paramLabel length
     * @paramLabel error
     */
    getBytes(param1: Swift.UnsafeMutablePointer<Swift.UnsafeMutablePointer>, fromOffset: Swift.Int64, length: Swift.Int, error: Swift.AutoreleasingUnsafeMutablePointer): Swift.Int;
    /**
     * Returns a CGImage representation of the asset.
     */
    fullResolutionImage(): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Returns a full resolution CGImage of the representation.
     * @paramLabel options
     */
    cgImage(options: ): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Returns a CGImage of the representation that is appropriate for displaying full screen.
     */
    fullScreenImage(): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Returns a persistent URL uniquely identifying the representation.
     */
    url(): Foundation.URL;
    /**
     * Returns a dictionary of dictionaries of metadata for the representation.
     */
    metadata(): ;
    /**
     * Returns the representation’s orientation.
     */
    orientation(): AssetsLibrary.ALAssetOrientation;
    /**
     * Returns the representation’s scale.
     */
    scale(): Swift.Float;
    /**
     * Returns a string representing the filename of the representation on disk.
     */
    filename(): Swift.String;
    constructor();
}