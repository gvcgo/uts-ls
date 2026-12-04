import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UICollectionView{
    /**
     * Constants that indicate how to scroll an item into the visible portion of the collection view.
     */
    export class ScrollPosition{
        /**
         * Creates a scroll-position structure with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        /**
         * Scroll so that the item is positioned at the top of the collection view’s bounds.
         */
        static top: UIKit.UICollectionView.ScrollPosition
        /**
         * Scroll so that the item is centered vertically in the collection view.
         */
        static centeredVertically: UIKit.UICollectionView.ScrollPosition
        /**
         * Scroll so that the item is positioned at the bottom of the collection view’s bounds.
         */
        static bottom: UIKit.UICollectionView.ScrollPosition
        /**
         * Scroll so that the item is positioned at the left edge of the collection view’s bounds.
         */
        static left: UIKit.UICollectionView.ScrollPosition
        /**
         * Scroll so that the item is centered horizontally in the collection view.
         */
        static centeredHorizontally: UIKit.UICollectionView.ScrollPosition
        /**
         * Scroll so that the item is positioned at the right edge of the collection view’s bounds.
         */
        static right: UIKit.UICollectionView.ScrollPosition
    }
}