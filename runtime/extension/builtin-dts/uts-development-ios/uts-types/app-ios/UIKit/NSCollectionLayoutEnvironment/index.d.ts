import * as UIKit from 'UIKit';

/**
 * A protocol used to provide information about the layout’s container and environment traits, such as size classes and display scale factor.
 */
export interface NSCollectionLayoutEnvironment<NSCollectionLayoutEnvironment> extends NSObjectProtocol{
    /**
     * Information about the layout's container, such as its size and content insets.
     */
    container: UIKit.NSCollectionLayoutContainer
    /**
     * The traits that describe the current environment of the layout, such as the size classes and display scale factor.
     */
    traitCollection: UIKit.UITraitCollection
}