import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A placeholder menu element that the system replaces with the result of the block’s completion handler.
 */
export class UIDeferredMenuElement extends UIKit.UIMenuElement{
    /**
     * A convenience initializer that creates a placeholder menu element that the system replaces with the result of the provider’s completion handler.
     * @paramLabel _
     */
    constructor(param1: (param0: (param0: (UIKit.UIMenuElement[]))=> void)=> void);
    /**
     * Returns a placeholder menu element that the system replaces with the result of the provider’s completion handler.
     * @paramLabel _
     */
    static uncached(param1: (param0: (param0: (UIKit.UIMenuElement[]))=> void)=> void): UIDeferredMenuElement;
    /**
     * A convenience initializer that creates a placeholder menu element that the system replaces with the result of the provider’s completion handler.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
}