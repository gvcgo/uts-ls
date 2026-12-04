import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ImageCaptureCore from 'ImageCaptureCore';

/**
 * An abstract class that represents a camera item.
 */
export class ICCameraItem extends ObjectiveC.NSObject{
    /**
     * The item’s parent device.
     */
    device: ImageCaptureCore.ICCameraDevice
    /**
     * This item’s parent folder.
     */
    parentFolder: ImageCaptureCore.ICCameraFolder
    /**
     * The item’s name.
     */
    name: Swift.String
    /**
     * The item’s uniform type identifier (UTI) string.
     */
    uti: Swift.String
    /**
     * A Boolean value that indicates whether the storage card in the camera is locked.
     */
    isLocked: Swift.Bool
    /**
     * A Boolean value indicating whether the item is a raw image file.
     */
    isRaw: Swift.Bool
    /**
     * A Boolean value that indicates whether this item is in a temporary store.
     */
    isInTemporaryStore: Swift.Bool
    /**
     * The item’s creation date, usually the same as its 
 creation date.
     */
    creationDate: Foundation.Date
    /**
     * The item’s modification date, usually the same as its 
 modification date.
     */
    modificationDate: Foundation.Date
    /**
     * The item’s thumbnail.
     */
    thumbnail: CoreGraphics.CGImage
    /**
     * The item’s metadata. 
     */
    metadata: 
    /**
     * A mutable dictionary to store arbitrary key-value pairs associated with a camera item.
     */
    userData: Foundation.NSMutableDictionary
    /**
     * The item’s 
 object handle value, if the camera uses the 
 protocol.
     */
    ptpObjectHandle: Swift.UInt32
    /**
     * A Boolean value indicating whether the item was captured on the camera after the camera’s content had been fully enumerated.
     */
    wasAddedAfterContentCatalogCompleted: Swift.Bool
    /**
     * Requests a thumbnail for the item. 
     */
    requestThumbnail(): void;
    /**
     * Requests metadata for the item. 
     */
    requestMetadata(): void;
    /**
     * Deletes the item’s cached thumbnail.
     */
    flushThumbnailCache(): void;
    /**
     * Deletes the item’s cached metadata.
     */
    flushMetadataCache(): void;
    /**
     * The item’s thumbnail if it is readily available. 
     */
    thumbnailIfAvailable: CoreGraphics.CGImage
    /**
     * A large thumbnail for the item if one is readily available.
     */
    largeThumbnailIfAvailable: CoreGraphics.CGImage
    /**
     * The item’s metadata if it is readily available. 
     */
    metadataIfAvailable: 
    constructor();
}