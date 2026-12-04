import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A graphical image, such as music album cover art, associated with a media item.
 */
export class MPMediaItemArtwork extends ObjectiveC.NSObject{
    /**
     * Initializes a media item artwork instance with a full-size image.
     * @paramLabel boundsSize
     * @paramLabel requestHandler
     */
    constructor(boundsSize: CoreFoundation.CGSize, requestHandler: (param0: (CoreFoundation.CGSize))=> UIKit.UIImage);
    /**
     * Returns the artwork image for an item at the given size.
     * @paramLabel at
     */
    image(at: CoreFoundation.CGSize): UIKit.UIImage;
    /**
     * The maximum size, in points, of the image associated with the media item artwork.
     */
    bounds: CoreFoundation.CGRect
    /**
     * The bounds, in points, of the content area for the full size image associated with the media item artwork.
     */
    imageCropRect: CoreFoundation.CGRect
    /**
     * Initializes a media item artwork instance with a full-size image.
     * @paramLabel image
     */
    constructor(image: UIKit.UIImage);
}