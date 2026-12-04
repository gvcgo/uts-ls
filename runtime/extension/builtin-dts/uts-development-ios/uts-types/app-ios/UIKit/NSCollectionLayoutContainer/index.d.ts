import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A protocol used to provide information about the size and content insets of a layout’s container.
 */
export interface NSCollectionLayoutContainer<NSCollectionLayoutContainer> extends NSObjectProtocol{
    /**
     * The size of the container before content insets are applied.
     */
    contentSize: CoreFoundation.CGSize
    /**
     * The size of the container after content insets are applied.
     */
    effectiveContentSize: CoreFoundation.CGSize
    /**
     * The amount of space added around the content of the container to adjust its final size.
     */
    contentInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * The amount of space added around the content of the container to adjust its final size after item content insets are applied.
     */
    effectiveContentInsets: UIKit.NSDirectionalEdgeInsets
}