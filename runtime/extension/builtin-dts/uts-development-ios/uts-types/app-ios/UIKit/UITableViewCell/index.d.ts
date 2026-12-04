export * from "./DragState"
export * from "./StateMask"
export * from "./AccessoryType"
export * from "./EditingStyle"
export * from "./FocusStyle"
export * from "./SelectionStyle"
export * from "./SeparatorStyle"
export * from "./CellStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * The visual representation of a single row in a table view.
 */
export class UITableViewCell extends UIKit.UIView{
    /**
     * Creates a table view from data in an unarchiver.
     * @paramLabel style
     * @paramLabel reuseIdentifier
     */
    constructor(style: UIKit.UITableViewCell.CellStyle, reuseIdentifier: Swift.String);
    /**
     * Creates a table view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Informs the cell to update its configuration for its current state.
     */
    setNeedsUpdateConfiguration(): void;
    /**
     * A Boolean value that determines whether the cell automatically updates its content configuration when its state changes.
     */
    automaticallyUpdatesContentConfiguration: Swift.Bool
    /**
     * The content view of the cell object.
     */
    contentView: UIKit.UIView
    /**
     * The image view of the table cell.
     */
    imageView: UIKit.UIImageView
    /**
     * The label to use for the main textual content of the table cell.
     */
    textLabel: UIKit.UILabel
    /**
     * The secondary label of the table cell, if one exists.
     */
    detailTextLabel: UIKit.UILabel
    /**
     * A Boolean value that determines whether the cell automatically updates its background configuration when its state changes.
     */
    automaticallyUpdatesBackgroundConfiguration: Swift.Bool
    /**
     * The view to use as the background of the cell.
     */
    backgroundView: UIKit.UIView
    /**
     * The view to use as the background for a selected cell.
     */
    selectedBackgroundView: UIKit.UIView
    /**
     * The background view to use for a selected cell when the table view allows multiple row selections.
     */
    multipleSelectionBackgroundView: UIKit.UIView
    /**
     * A string for identifying a reusable cell.
     */
    reuseIdentifier: Swift.String
    /**
     * Prepares a reusable cell for reuse by the table view’s delegate.
     */
    prepareForReuse(): void;
    /**
     * The style of selection for a cell.
     */
    selectionStyle: UIKit.UITableViewCell.SelectionStyle
    /**
     * A Boolean value that indicates whether the cell is selected.
     */
    isSelected: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is highlighted.
     */
    isHighlighted: Swift.Bool
    /**
     * Sets the selected state of the cell, optionally animating the transition between states.
     * @paramLabel _
     * @paramLabel animated
     */
    setSelected(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * Sets the highlighted state of the cell, optionally animating the transition between states.
     * @paramLabel _
     * @paramLabel animated
     */
    setHighlighted(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * The editing style of the cell.
     */
    editingStyle: UIKit.UITableViewCell.EditingStyle
    /**
     * A Boolean value that determines whether the cell shows the reordering control.
     */
    showsReorderControl: Swift.Bool
    /**
     * A Boolean value that controls whether the cell background is indented when the table view is in editing mode.
     */
    shouldIndentWhileEditing: Swift.Bool
    /**
     * The type of standard accessory view for the cell to use in the table view’s normal state.
     */
    accessoryType: UIKit.UITableViewCell.AccessoryType
    /**
     * The view to use on the right side of the cell, typically as a control, in the table view’s normal state.
     */
    accessoryView: UIKit.UIView
    /**
     * The type of standard accessory view for the cell to use in the table view’s editing state.
     */
    editingAccessoryType: UIKit.UITableViewCell.AccessoryType
    /**
     * The view to use on the right side of the cell, typically as a control, in the table view’s editing state.
     */
    editingAccessoryView: UIKit.UIView
    /**
     * The indentation level of the cell’s content.
     */
    indentationLevel: Swift.Int
    /**
     * The width for each level of indentation of a cell’s content.
     */
    indentationWidth: CoreGraphics.CGFloat
    /**
     * The inset values for the separator line drawn beneath the cell.
     */
    separatorInset: UIKit.UIEdgeInsets
    /**
     * A Boolean value that indicates whether the cell is in an editable state.
     */
    isEditing: Swift.Bool
    /**
     * Toggles the cell into and out of editing mode.
     * @paramLabel _
     * @paramLabel animated
     */
    setEditing(param1: Swift.Bool, animated: Swift.Bool): void;
    /**
     * A Boolean value that indicates whether the cell is currently showing the delete-confirmation button.
     */
    showingDeleteConfirmation: Swift.Bool
    /**
     * The appearance of the cell when focused.
     */
    focusStyle: UIKit.UITableViewCell.FocusStyle
    /**
     * Notifies the cell that it’s about to transition to a new cell state.
     * @paramLabel to
     */
    willTransition(to: UIKit.UITableViewCell.StateMask): void;
    /**
     * Notifies the cell that it transitioned to a new cell state.
     * @paramLabel to
     */
    didTransition(to: UIKit.UITableViewCell.StateMask): void;
    /**
     * Notifies the cell that its drag status changed.
     * @paramLabel _
     */
    dragStateDidChange(param1: UIKit.UITableViewCell.DragState): void;
    /**
     * A Boolean value indicating whether users can interact with a cell while it is being dragged.
     */
    userInteractionEnabledWhileDragging: Swift.Bool
    /**
     * Creates a table view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a table view from data in an unarchiver.
     */
    constructor();
    /**
     * The current content configuration of the cell.
     */
    contentConfiguration: UIKit.UIContentConfiguration
    /**
     * Retrieves a default list content configuration for the cell’s style.
     */
    defaultContentConfiguration(): UIKit.UIListContentConfiguration;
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
    configurationUpdateHandler: (param0: [UIKit.UITableViewCell, UIKit.UICellConfigurationState])=> void
}