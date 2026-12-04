import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIImagePickerController{
    /**
     * Keys you use to retrieve information from the editing dictionary about the media that the user selected.
     */
    export class InfoKey{
        /**
         * Creates a new editing information key with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The media type selected by the user.
         */
        static mediaType: UIKit.UIImagePickerController.InfoKey
        /**
         * The original, uncropped image selected by the user.
         */
        static originalImage: UIKit.UIImagePickerController.InfoKey
        /**
         * An image edited by the user.
         */
        static editedImage: UIKit.UIImagePickerController.InfoKey
        /**
         * The cropping rectangle that was applied to the original image.
         */
        static cropRect: UIKit.UIImagePickerController.InfoKey
        /**
         * The filesystem URL for the movie.
         */
        static mediaURL: UIKit.UIImagePickerController.InfoKey
        /**
         * The Assets Library URL for the original version of the picked item.
         */
        static referenceURL: UIKit.UIImagePickerController.InfoKey
        /**
         * Metadata for a newly-captured photograph.
         */
        static mediaMetadata: UIKit.UIImagePickerController.InfoKey
        /**
         * The Live Photo representation of the selected or captured photo.
         */
        static livePhoto: UIKit.UIImagePickerController.InfoKey
        /**
         * A Photos asset for the image.
         */
        static phAsset: UIKit.UIImagePickerController.InfoKey
        /**
         * The URL of the image file. 
         */
        static imageURL: UIKit.UIImagePickerController.InfoKey
    }
}