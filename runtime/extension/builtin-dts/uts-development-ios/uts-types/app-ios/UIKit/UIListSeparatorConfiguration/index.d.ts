export * from "./Visibility"

import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A configuration that controls the list separator appearance in a list section.
 */
export class UIListSeparatorConfiguration{
    /**
     * The visibility of the top separator for the item the configuration applies to.
     */
    topSeparatorVisibility: UIKit.UIListSeparatorConfiguration.Visibility
    /**
     * The visibility of the bottom separator for the item the configuration applies to.
     */
    bottomSeparatorVisibility: UIKit.UIListSeparatorConfiguration.Visibility
    /**
     * A constant that specifies a placeholder size for separator insets.
     */
    static automaticInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * Insets to apply to the top separator of the item the configuration applies to.
     */
    topSeparatorInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * Insets to apply to the bottom separator of the item the configuration applies to.
     */
    bottomSeparatorInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * The color to use for the separators of the item the configuration applies to.
     */
    color: UIKit.UIColor
    /**
     * The color to use for the separators of the item the configuration applies to when the item is in a multiple-selection group.
     */
    multipleSelectionColor: UIKit.UIColor
    /**
     * The visual effect to use for the separators of the item the configuration applies to.
     */
    visualEffect: UIKit.UIVisualEffect
    /**
     * Creates a list separator configuration with default values according to the specified list appearance.
     * @paramLabel listAppearance
     */
    constructor(listAppearance: UIKit.UICollectionLayoutListConfiguration.Appearance);
    /**
     * Hashes the essential components of the list separator configuration by feeding them into the hasher.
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