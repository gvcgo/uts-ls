export * from "./DropState"
export * from "./DragState"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A structure that encapsulates a cell’s state.
 */
export class UICellConfigurationState{
    /**
     * The traits that describe the current layout environment of the view, such as the user interface style and layout direction.
     */
    traitCollection: UIKit.UITraitCollection
    /**
     * A Boolean value that indicates whether the cell is in a disabled state.
     */
    isDisabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is in a highlighted state.
     */
    isHighlighted: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is in a selected state.
     */
    isSelected: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is in a focused state.
     */
    isFocused: Swift.Bool
    /**
     * A Boolean value that indicates whether the view is in a pinned state.
     */
    isPinned: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is in editing mode.
     */
    isEditing: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is in an expanded state, such as in an outline.
     */
    isExpanded: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is in a swiped state.
     */
    isSwiped: Swift.Bool
    /**
     * A Boolean value that indicates whether the cell is reordering.
     */
    isReordering: Swift.Bool
    /**
     * The cell’s drag state.
     */
    cellDragState: UIKit.UICellConfigurationState.DragState
    /**
     * The cell’s drop state.
     */
    cellDropState: UIKit.UICellConfigurationState.DropState
    /**
     * Creates a cell configuration state with the specified trait collection.
     * @paramLabel traitCollection
     */
    constructor(traitCollection: UIKit.UITraitCollection);
    /**
     * Hashes the essential components of the cell configuration state by feeding them into the hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
    /**
     * A textual representation of this instance, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * The custom mirror for this instance.
     */
    customMirror: Swift.Mirror
}