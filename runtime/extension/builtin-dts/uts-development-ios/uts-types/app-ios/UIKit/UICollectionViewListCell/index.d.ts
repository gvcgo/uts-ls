import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A collection view cell that provides list features and default styling.
 */
export class UICollectionViewListCell extends UIKit.UICollectionViewCell{
    /**
     * The level of indentation for the cell.
     */
    indentationLevel: Swift.Int
    /**
     * The width of an indentation level.
     */
    indentationWidth: CoreGraphics.CGFloat
    /**
     * A Boolean value that detemines whether the cell indents accessories on the leading side.
     */
    indentsAccessories: Swift.Bool
    /**
     * A guide for laying out separators in relation to the primary content in the cell.
     */
    separatorLayoutGuide: UIKit.UILayoutGuide
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
    /**
     * Retrieves a default list content configuration for the cell’s style.
     */
    defaultContentConfiguration(): UIKit.UIListContentConfiguration;
    /**
     * An array of the accessories that decorate the cell.
     */
    accessories: UIKit.UICellAccessory[]
}