import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A structure that encapsulates a view’s state.
 */
export class UIViewConfigurationState{
    /**
     * The traits that describe the current layout environment of the view, such as the user interface style and layout direction.
     */
    traitCollection: UIKit.UITraitCollection
    /**
     * A Boolean value that indicates whether the view is in a disabled state.
     */
    isDisabled: Swift.Bool
    /**
     * A Boolean value that indicates whether the view is in a highlighted state.
     */
    isHighlighted: Swift.Bool
    /**
     * A Boolean value that indicates whether the view is in a selected state.
     */
    isSelected: Swift.Bool
    /**
     * A Boolean value that indicates whether the view is in a focused state.
     */
    isFocused: Swift.Bool
    /**
     * A Boolean value that indicates whether the view is in a pinned state.
     */
    isPinned: Swift.Bool
    /**
     * Creates a view configuration state with the specified trait collection.
     * @paramLabel traitCollection
     */
    constructor(traitCollection: UIKit.UITraitCollection);
    /**
     * Hashes the essential components of the view configuration state by feeding them into the hasher.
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