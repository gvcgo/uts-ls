import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * The methods that let you coordinate with a flow layout object to implement a grid-based layout.
 */
export interface UICollectionViewDelegateFlowLayout<UICollectionViewDelegateFlowLayout> extends UICollectionViewDelegate, UIScrollViewDelegate, NSObjectProtocol{
    /**
     * Asks the delegate for the size of the footer view in the specified section.
     * @paramLabel _
     * @paramLabel layout
     * @paramLabel sizeForItemAt
     */
    collectionView<UICollectionViewDelegateFlowLayout>(param1: UIKit.UICollectionView, layout: UIKit.UICollectionViewLayout, sizeForItemAt: Foundation.IndexPath): CoreFoundation.CGSize;
    /**
     * Asks the delegate for the size of the footer view in the specified section.
     * @paramLabel _
     * @paramLabel layout
     * @paramLabel insetForSectionAt
     */
    collectionView<UICollectionViewDelegateFlowLayout>(param1: UIKit.UICollectionView, layout: UIKit.UICollectionViewLayout, insetForSectionAt: Swift.Int): UIKit.UIEdgeInsets;
    /**
     * Asks the delegate for the size of the footer view in the specified section.
     * @paramLabel _
     * @paramLabel layout
     * @paramLabel minimumLineSpacingForSectionAt
     */
    collectionView<UICollectionViewDelegateFlowLayout>(param1: UIKit.UICollectionView, layout: UIKit.UICollectionViewLayout, minimumLineSpacingForSectionAt: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Asks the delegate for the size of the footer view in the specified section.
     * @paramLabel _
     * @paramLabel layout
     * @paramLabel minimumInteritemSpacingForSectionAt
     */
    collectionView<UICollectionViewDelegateFlowLayout>(param1: UIKit.UICollectionView, layout: UIKit.UICollectionViewLayout, minimumInteritemSpacingForSectionAt: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Asks the delegate for the size of the footer view in the specified section.
     * @paramLabel _
     * @paramLabel layout
     * @paramLabel referenceSizeForHeaderInSection
     */
    collectionView<UICollectionViewDelegateFlowLayout>(param1: UIKit.UICollectionView, layout: UIKit.UICollectionViewLayout, referenceSizeForHeaderInSection: Swift.Int): CoreFoundation.CGSize;
    /**
     * Asks the delegate for the size of the footer view in the specified section.
     * @paramLabel _
     * @paramLabel layout
     * @paramLabel referenceSizeForFooterInSection
     */
    collectionView<UICollectionViewDelegateFlowLayout>(param1: UIKit.UICollectionView, layout: UIKit.UICollectionViewLayout, referenceSizeForFooterInSection: Swift.Int): CoreFoundation.CGSize;
}