import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A set of methods you can implement to respond to messages from a document interaction controller.
 */
export interface UIDocumentInteractionControllerDelegate<UIDocumentInteractionControllerDelegate> extends NSObjectProtocol{
    /**
     * Called when a document interaction controller needs a view controller for presenting a document preview.
     * @paramLabel _
     */
    documentInteractionControllerViewControllerForPreview<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): UIKit.UIViewController;
    /**
     * Called when a document interaction controller needs the rectangle to use as the starting point for animating the display of a document preview.
     * @paramLabel _
     */
    documentInteractionControllerRectForPreview<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): CoreFoundation.CGRect;
    /**
     * Called when a document interaction controller needs the starting point for animating the display of a document preview.
     * @paramLabel _
     */
    documentInteractionControllerViewForPreview<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): UIKit.UIView;
    /**
     * Called when a document interaction controller is about to display a preview for its document.
     * @paramLabel _
     */
    documentInteractionControllerWillBeginPreview<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): void;
    /**
     * Called when a document interaction controller has dismissed its document preview.
     * @paramLabel _
     */
    documentInteractionControllerDidEndPreview<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): void;
    /**
     * Called when a document interaction controller is about to display an options menu.
     * @paramLabel _
     */
    documentInteractionControllerWillPresentOptionsMenu<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): void;
    /**
     * Called when a document interaction controller has dismissed its options menu.
     * @paramLabel _
     */
    documentInteractionControllerDidDismissOptionsMenu<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): void;
    /**
     * Called when a document interaction controller is about to display an Open In menu.
     * @paramLabel _
     */
    documentInteractionControllerWillPresentOpenInMenu<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): void;
    /**
     * Called when a document interaction controller has dismissed its Open In menu.
     * @paramLabel _
     */
    documentInteractionControllerDidDismissOpenInMenu<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController): void;
    /**
     * Called when a document interaction controller’s document has been handed off to the specified application.
     * @paramLabel _
     * @paramLabel willBeginSendingToApplication
     */
    documentInteractionController<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController, willBeginSendingToApplication: Swift.String): void;
    /**
     * Called when a document interaction controller’s document has been handed off to the specified application.
     * @paramLabel _
     * @paramLabel didEndSendingToApplication
     */
    documentInteractionController<UIDocumentInteractionControllerDelegate>(param1: UIKit.UIDocumentInteractionController, didEndSendingToApplication: Swift.String): void;
}