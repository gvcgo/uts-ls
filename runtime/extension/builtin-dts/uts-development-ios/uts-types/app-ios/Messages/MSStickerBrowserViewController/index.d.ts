import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Messages from 'Messages';

/**
 * A view controller that provides dynamic content to the standard sticker browser.
 */
export class MSStickerBrowserViewController extends UIKit.UIViewController{
    /**
     * Creates a new sticker browser view controller with stickers of the provided size.
     * @paramLabel stickerSize
     */
    constructor(stickerSize: Messages.MSStickerSize);
    /**
     * The sticker browser view managed by this controller.
     */
    stickerBrowserView: Messages.MSStickerBrowserView
    /**
     * A constant that indicates the size of the stickers.
     */
    stickerSize: Messages.MSStickerSize
    /**
     * Creates a new sticker browser view controller with stickers of the provided size.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a new sticker browser view controller with stickers of the provided size.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new sticker browser view controller with stickers of the provided size.
     */
    constructor();
}