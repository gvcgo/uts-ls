import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as AssetsLibrary from 'AssetsLibrary';
import * as Swift from 'Swift';

/**
 * An instance of 
 provides access to the videos and photos that are under the control of the Photos application.
 */
export class ALAssetsLibrary extends ObjectiveC.NSObject{
    /**
     * Invokes a given block passing as a parameter each of the asset groups that match the given asset group type.
     * @paramLabel withTypes
     * @paramLabel using
     * @paramLabel failureBlock
     */
    enumerateGroups(withTypes: Swift.Int, using: AssetsLibrary.ALAssetsLibraryGroupsEnumerationResultsBlock, failureBlock: AssetsLibrary.ALAssetsLibraryAccessFailureBlock): void;
    /**
     * Invokes a given block passing as a parameter an asset identified by a specified file URL.
     * @paramLabel for
     * @paramLabel resultBlock
     * @paramLabel failureBlock
     */
    asset(_for: Foundation.URL, resultBlock: AssetsLibrary.ALAssetsLibraryAssetForURLResultBlock, failureBlock: AssetsLibrary.ALAssetsLibraryAccessFailureBlock): void;
    /**
     * Returns an assets group in the result block for a URL previously retrieved from an 
 object.
     * @paramLabel for
     * @paramLabel resultBlock
     * @paramLabel failureBlock
     */
    group(_for: Foundation.URL, resultBlock: AssetsLibrary.ALAssetsLibraryGroupResultBlock, failureBlock: AssetsLibrary.ALAssetsLibraryAccessFailureBlock): void;
    /**
     * Adds a new assets group to the library.
     * @paramLabel withName
     * @paramLabel resultBlock
     * @paramLabel failureBlock
     */
    addAssetsGroupAlbum(withName: Swift.String, resultBlock: AssetsLibrary.ALAssetsLibraryGroupResultBlock, failureBlock: AssetsLibrary.ALAssetsLibraryAccessFailureBlock): void;
    /**
     * Writes a given image and metadata to the Photos Album.
     * @paramLabel toSavedPhotosAlbum
     * @paramLabel orientation
     * @paramLabel completionBlock
     */
    writeImage(toSavedPhotosAlbum: CoreGraphics.CGImage, orientation: AssetsLibrary.ALAssetOrientation, completionBlock: AssetsLibrary.ALAssetsLibraryWriteImageCompletionBlock): void;
    /**
     * Writes a given image and metadata to the Photos Album.
     * @paramLabel toSavedPhotosAlbum
     * @paramLabel metadata
     * @paramLabel completionBlock
     */
    writeImage(toSavedPhotosAlbum: CoreGraphics.CGImage, metadata: , completionBlock: AssetsLibrary.ALAssetsLibraryWriteImageCompletionBlock): void;
    /**
     * Writes given image data and metadata to the Photos Album.
     * @paramLabel toSavedPhotosAlbum
     * @paramLabel metadata
     * @paramLabel completionBlock
     */
    writeImageData(toSavedPhotosAlbum: Foundation.Data, metadata: , completionBlock: AssetsLibrary.ALAssetsLibraryWriteImageCompletionBlock): void;
    /**
     * Saves a video identified by a given URL to the Saved Photos album.
     * @paramLabel toSavedPhotosAlbum
     * @paramLabel completionBlock
     */
    writeVideoAtPath(toSavedPhotosAlbum: Foundation.URL, completionBlock: AssetsLibrary.ALAssetsLibraryWriteVideoCompletionBlock): void;
    /**
     * Returns a Boolean value that indicates whether a video identified by a given URL is compatible with the Saved Photos album.
     * @paramLabel compatibleWithSavedPhotosAlbum
     */
    videoAtPathIs(compatibleWithSavedPhotosAlbum: Foundation.URL): Swift.Bool;
    /**
     * Returns photo data authorization status for this application.
     */
    static authorizationStatus(): AssetsLibrary.ALAuthorizationStatus;
    /**
     * Disables shared photo streams notifications and asset retrieval.
     */
    static disableSharedPhotoStreamsSupport(): void;
    constructor();
    /**
     * @paramLabel _
     * @paramLabel usingBlock
     * @paramLabel failureBlock
     */
    enumerateGroupsWithTypes(param1: Swift.UInt32, usingBlock: AssetsLibrary.ALAssetsLibraryGroupsEnumerationResultsBlock, failureBlock: AssetsLibrary.ALAssetsLibraryAccessFailureBlock): void;
}