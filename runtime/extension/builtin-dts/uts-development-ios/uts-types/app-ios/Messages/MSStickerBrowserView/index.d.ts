import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Messages from 'Messages';

/**
 * A browser view that displays a dynamically generated list of stickers.
 */
export class MSStickerBrowserView extends UIKit.UIView{
    /**
     * Creates a new sticker browser containing stickers of the specified size.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a new sticker browser containing stickers of the specified size.
     * @paramLabel frame
     * @paramLabel stickerSize
     */
    constructor(frame: CoreFoundation.CGRect, stickerSize: Messages.MSStickerSize);
    /**
     * The size of the stickers in the browser.
     */
    stickerSize: Messages.MSStickerSize
    /**
     * The sticker browser’s data source.
     */
    dataSource: Messages.MSStickerBrowserViewDataSource
    /**
     * The distance that the content is offset from the browser’s origin.
     */
    contentOffset: CoreFoundation.CGPoint
    /**
     * The distance that the content is inset from the edge of the browser view.
     */
    contentInset: UIKit.UIEdgeInsets
    /**
     * Sets the offset distance between the content and the browser’s origin.
     * @paramLabel _
     * @paramLabel animated
     */
    setContentOffset(param1: CoreFoundation.CGPoint, animated: Swift.Bool): void;
    /**
     * Asks the sticker browser to reload its data from the data source.
     */
    reloadData(): void;
    /**
     * Creates a new sticker browser containing stickers of the specified size.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new sticker browser containing stickers of the specified size.
     */
    constructor();
}