import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as QuickLook from 'QuickLook';
import * as Swift from 'Swift';

/**
 * A specialized view controller for previewing an item.
 */
export class QLPreviewController extends UIKit.UIViewController{
    /**
     * Returns a Boolean value that indicates whether the preview controller can display an item.
     * @paramLabel _
     */
    static canPreview(param1: QuickLook.QLPreviewItem): Swift.Bool;
    /**
     * The preview controller’s data source.
     */
    dataSource: QuickLook.QLPreviewControllerDataSource
    /**
     * Asks the preview controller to reload its data from its data source.
     */
    reloadData(): void;
    /**
     * Asks the Quick Look preview controller to recompute the display of the current preview item.
     */
    refreshCurrentPreviewItem(): void;
    /**
     * The index within the preview item navigation list of the item currently displayed in the Quick Look preview controller.
     */
    currentPreviewItemIndex: Swift.Int
    /**
     * The item currently displayed in the Quick Look preview controller.
     */
    currentPreviewItem: QuickLook.QLPreviewItem
    /**
     * The preview controller’s delegate object.
     */
    delegate: QuickLook.QLPreviewControllerDelegate
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}