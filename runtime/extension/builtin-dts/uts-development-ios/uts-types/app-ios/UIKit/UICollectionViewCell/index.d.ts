export * from "./DragState"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A single data item when that item is within the collection view’s visible bounds.
 */
export class UICollectionViewCell extends UIKit.UICollectionReusableView{
    /**
     * Informs the cell to update its configuration for its current state.
     */
    setNeedsUpdateConfiguration(): void;
    /**
     * A Boolean value that determines whether the cell automatically updates its content configuration when its state changes.
     */
    automaticallyUpdatesContentConfiguration: Swift.Bool
    /**
     * The main view that you add your cell’s custom content to.
     */
    contentView: UIKit.UIView
    /**
     * The selection state of the cell.
     */
    isSelected: Swift.Bool
    /**
     * The highlight state of the cell.
     */
    isHighlighted: Swift.Bool
    /**
     * Called when the drag state of the cell changes.
     * @paramLabel _
     */
    dragStateDidChange(param1: UIKit.UICollectionViewCell.DragState): void;
    /**
     * A Boolean value that determines whether the cell automatically updates its background configuration when its state changes.
     */
    automaticallyUpdatesBackgroundConfiguration: Swift.Bool
    /**
     * The view that displays behind the cell’s other content.
     */
    backgroundView: UIKit.UIView
    /**
     * The view that displays just above the background view for a selected cell. 
     */
    selectedBackgroundView: UIKit.UIView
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
     * The current content configuration of the cell.
     */
    contentConfiguration: UIKit.UIContentConfiguration
    /**
     * The current background configuration of the cell.
     */
    backgroundConfiguration: UIKit.UIBackgroundConfiguration
    /**
     * Retrieves a background configuration with system default values.
     */
    defaultBackgroundConfiguration(): UIKit.UIBackgroundConfiguration;
    /**
     * The current configuration state of the cell.
     */
    configurationState: UIKit.UICellConfigurationState
    /**
     * Updates the cell’s configuration using the current state.
     * @paramLabel using
     */
    updateConfiguration(using: UIKit.UICellConfigurationState): void;
    /**
     * A block for handling updates to the cell’s configuration using the current state.
     */
    configurationUpdateHandler: (param0: [UIKit.UICollectionViewCell, UIKit.UICellConfigurationState])=> void
}