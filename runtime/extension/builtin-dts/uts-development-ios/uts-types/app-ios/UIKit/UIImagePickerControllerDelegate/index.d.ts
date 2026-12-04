import * as UIKit from 'UIKit';

/**
 * A set of methods that your delegate object must implement to interact with the image picker interface.
 */
export interface UIImagePickerControllerDelegate<UIImagePickerControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate that the user picked a still image or movie.
     * @paramLabel _
     * @paramLabel didFinishPickingMediaWithInfo
     */
    imagePickerController<UIImagePickerControllerDelegate>(param1: UIKit.UIImagePickerController, didFinishPickingMediaWithInfo: ): void;
    /**
     * Tells the delegate that the user canceled the pick operation.
     * @paramLabel _
     */
    imagePickerControllerDidCancel<UIImagePickerControllerDelegate>(param1: UIKit.UIImagePickerController): void;
}