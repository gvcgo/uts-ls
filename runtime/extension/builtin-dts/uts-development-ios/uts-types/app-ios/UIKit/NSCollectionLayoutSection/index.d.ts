import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A container that combines a set of groups into distinct visual groupings.
 */
export class NSCollectionLayoutSection extends ObjectiveC.NSObject{
    /**
     * Creates a section containing the specified group.
     * @paramLabel group
     */
    constructor(group: UIKit.NSCollectionLayoutGroup);
    /**
     * The amount of space between the content of the section and its boundaries.
     */
    contentInsets: UIKit.NSDirectionalEdgeInsets
    /**
     * The amount of space between the groups in the section.
     */
    interGroupSpacing: CoreGraphics.CGFloat
    /**
     * The boundary to reference when defining content insets.
     */
    contentInsetsReference: UIKit.UIContentInsetsReference
    /**
     * The reference boundary for content insets on boundary supplementary items.
     */
    supplementaryContentInsetsReference: UIKit.UIContentInsetsReference
    /**
     * The section’s scrolling behavior in relation to the main layout axis.
     */
    orthogonalScrollingBehavior: UIKit.UICollectionLayoutSectionOrthogonalScrollingBehavior
    /**
     * An array of the supplementary items that are associated with the boundary edges of the section, such as headers and footers.
     */
    boundarySupplementaryItems: UIKit.NSCollectionLayoutBoundarySupplementaryItem[]
    /**
     * A closure called before each layout cycle to allow modification of the items in the section immediately before they’re displayed.
     */
    visibleItemsInvalidationHandler: (param0: [UIKit.NSCollectionLayoutVisibleItem[], CoreFoundation.CGPoint, UIKit.NSCollectionLayoutEnvironment])=> void
    /**
     * An array of the decoration items that are anchored to the section, such as background decoration views.
     */
    decorationItems: UIKit.NSCollectionLayoutDecorationItem[]
    /**
     * A Boolean value that indicates whether the section’s supplementary items follow the specified content insets for the section.
     */
    supplementariesFollowContentInsets: Swift.Bool
    /**
     * Creates a list section with the specified list configuration and layout environment.
     * @paramLabel using
     * @paramLabel layoutEnvironment
     */
    static list(using: UIKit.UICollectionLayoutListConfiguration, layoutEnvironment: UIKit.NSCollectionLayoutEnvironment): UIKit.NSCollectionLayoutSection;
}