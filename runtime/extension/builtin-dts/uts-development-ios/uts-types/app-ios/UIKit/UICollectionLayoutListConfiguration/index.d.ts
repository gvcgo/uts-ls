export * from "./FooterMode"
export * from "./HeaderMode"
export * from "./Appearance"

import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A configuration for creating a list layout.
 */
export class UICollectionLayoutListConfiguration{
    /**
     * Creates a list layout configuration with the specified appearance.
     * @paramLabel appearance
     */
    constructor(appearance: UIKit.UICollectionLayoutListConfiguration.Appearance);
    /**
     * The overall appearance of the list. 
     */
    appearance: UIKit.UICollectionLayoutListConfiguration.Appearance
    /**
     * A Boolean value that determines whether the list shows separators between cells.
     */
    showsSeparators: Swift.Bool
    /**
     * The section's preferred configuration for list separators. 
     */
    separatorConfiguration: UIKit.UIListSeparatorConfiguration
    /**
     * The closure that provides granular control over the list separator appearance of each item.
     */
    itemSeparatorHandler: (param0: [Foundation.IndexPath, UIKit.UIListSeparatorConfiguration])=> UIKit.UIListSeparatorConfiguration
    /**
     * The background color of the list.
     */
    backgroundColor: UIKit.UIColor
    /**
     * The closure that provides the set of actions to display when swiping on the leading edge of the cell.
     */
    leadingSwipeActionsConfigurationProvider: (param0: (Foundation.IndexPath))=> UIKit.UISwipeActionsConfiguration
    /**
     * The closure that provides the set of actions to display when swiping on the trailing edge of the cell.
     */
    trailingSwipeActionsConfigurationProvider: (param0: (Foundation.IndexPath))=> UIKit.UISwipeActionsConfiguration
    /**
     * The type of header to use for the list. 
     */
    headerMode: UIKit.UICollectionLayoutListConfiguration.HeaderMode
    /**
     * The type of footer to use for the list. 
     */
    footerMode: UIKit.UICollectionLayoutListConfiguration.FooterMode
    /**
     * The amount of padding above each section header. 
     */
    headerTopPadding: CoreGraphics.CGFloat
}