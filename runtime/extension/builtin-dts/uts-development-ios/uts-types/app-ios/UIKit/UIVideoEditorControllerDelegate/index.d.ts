import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A set of methods that your delegate object must implement to respond to the video editor.
 */
export interface UIVideoEditorControllerDelegate<UIVideoEditorControllerDelegate> extends NSObjectProtocol{
    /**
     * Notifies the delegate when the video editor is unable to load or save a movie.
     * @paramLabel _
     * @paramLabel didSaveEditedVideoToPath
     */
    videoEditorController<UIVideoEditorControllerDelegate>(param1: UIKit.UIVideoEditorController, didSaveEditedVideoToPath: Swift.String): void;
    /**
     * Notifies the delegate when the video editor is unable to load or save a movie.
     * @paramLabel _
     * @paramLabel didFailWithError
     */
    videoEditorController<UIVideoEditorControllerDelegate>(param1: UIKit.UIVideoEditorController, didFailWithError: Error): void;
    /**
     * Notifies the delegate when the user cancels a movie editing operation.
     * @paramLabel _
     */
    videoEditorControllerDidCancel<UIVideoEditorControllerDelegate>(param1: UIKit.UIVideoEditorController): void;
}