import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AssetsLibrary from 'AssetsLibrary';
import * as Swift from 'Swift';

/**
 * An 
 object represents a photo or a video managed by the Photo application.
 */
export class ALAsset extends ObjectiveC.NSObject{
    /**
     * Returns the value for a given property.
     * @paramLabel forProperty
     */
    value(forProperty: Swift.String): Any;
    /**
     * Returns an asset representation object for the default representation.
     */
    defaultRepresentation(): AssetsLibrary.ALAssetRepresentation;
    /**
     * Returns an asset representation object for a given representation UTI.
     * @paramLabel forUTI
     */
    representation(forUTI: Swift.String): AssetsLibrary.ALAssetRepresentation;
    /**
     * Returns a thumbnail representation of the asset.
     */
    thumbnail(): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Returns an aspect ratio thumbnail of the asset.
     */
    aspectRatioThumbnail(): Swift.Unmanaged<Swift.Unmanaged>;
    /**
     * Saves image data to the Saved Photos album.
     * @paramLabel toSavedPhotosAlbum
     * @paramLabel metadata
     * @paramLabel completionBlock
     */
    writeModifiedImageData(toSavedPhotosAlbum: Foundation.Data, metadata: , completionBlock: AssetsLibrary.ALAssetsLibraryWriteImageCompletionBlock): void;
    /**
     * Saves the video at a specified path to the Saved Photos album.
     * @paramLabel toSavedPhotosAlbum
     * @paramLabel completionBlock
     */
    writeModifiedVideoAtPath(toSavedPhotosAlbum: Foundation.URL, completionBlock: AssetsLibrary.ALAssetsLibraryWriteVideoCompletionBlock): void;
    /**
     * The original version of the asset.
     */
    original: AssetsLibrary.ALAsset
    /**
     * Indicates whether the asset is editable.
     */
    isEditable: Swift.Bool
    /**
     *  Replaces the image data in the receiver with given image data
     * @paramLabel _
     * @paramLabel metadata
     * @paramLabel completionBlock
     */
    setImageData(param1: Foundation.Data, metadata: , completionBlock: AssetsLibrary.ALAssetsLibraryWriteImageCompletionBlock): void;
    /**
     * Replaces the video data in receiver with the video at a given URL.
     * @paramLabel _
     * @paramLabel completionBlock
     */
    setVideoAtPath(param1: Foundation.URL, completionBlock: AssetsLibrary.ALAssetsLibraryWriteVideoCompletionBlock): void;
    constructor();
}