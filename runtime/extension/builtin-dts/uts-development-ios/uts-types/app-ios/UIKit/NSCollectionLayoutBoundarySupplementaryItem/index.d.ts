import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object used to add headers or footers to a collection view.
 */
export class NSCollectionLayoutBoundarySupplementaryItem extends UIKit.NSCollectionLayoutSupplementaryItem{
    /**
     * Creates a boundary supplementary item of the specified size and element kind, with an alignment relative to a section or layout at an absolute offset.
     * @paramLabel layoutSize
     * @paramLabel elementKind
     * @paramLabel alignment
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, elementKind: Swift.String, alignment: UIKit.NSRectAlignment);
    /**
     * Creates a boundary supplementary item of the specified size and element kind, with an alignment relative to a section or layout at an absolute offset.
     * @paramLabel layoutSize
     * @paramLabel elementKind
     * @paramLabel alignment
     * @paramLabel absoluteOffset
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, elementKind: Swift.String, alignment: UIKit.NSRectAlignment, absoluteOffset: CoreFoundation.CGPoint);
    /**
     * A Boolean value that indicates whether a boundary supplementary item extends the content area of the section or layout it’s attached to.
     */
    extendsBoundary: Swift.Bool
    /**
     * A Boolean value that indicates whether a header or footer is pinned to the top or bottom visible boundary of the section or layout it’s attached to.
     */
    pinToVisibleBounds: Swift.Bool
    /**
     * The alignment of the boundary supplementary item relative to the section or layout it’s attached to.
     */
    alignment: UIKit.NSRectAlignment
    /**
     * The floating-point value of the boundary supplementary item’s offset from the section or layout it’s attached to.
     */
    offset: CoreFoundation.CGPoint
    /**
     * Creates a boundary supplementary item of the specified size and element kind, with an alignment relative to a section or layout at an absolute offset.
     * @paramLabel layoutSize
     * @paramLabel elementKind
     * @paramLabel containerAnchor
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, elementKind: Swift.String, containerAnchor: UIKit.NSCollectionLayoutAnchor);
    /**
     * Creates a boundary supplementary item of the specified size and element kind, with an alignment relative to a section or layout at an absolute offset.
     * @paramLabel layoutSize
     * @paramLabel elementKind
     * @paramLabel containerAnchor
     * @paramLabel itemAnchor
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, elementKind: Swift.String, containerAnchor: UIKit.NSCollectionLayoutAnchor, itemAnchor: UIKit.NSCollectionLayoutAnchor);
    /**
     * Creates a boundary supplementary item of the specified size and element kind, with an alignment relative to a section or layout at an absolute offset.
     * @paramLabel layoutSize
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize);
    /**
     * Creates a boundary supplementary item of the specified size and element kind, with an alignment relative to a section or layout at an absolute offset.
     * @paramLabel layoutSize
     * @paramLabel supplementaryItems
     */
    constructor(layoutSize: UIKit.NSCollectionLayoutSize, supplementaryItems: UIKit.NSCollectionLayoutSupplementaryItem[]);
}