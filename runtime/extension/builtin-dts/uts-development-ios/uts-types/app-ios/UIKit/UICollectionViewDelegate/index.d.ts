import * as CoreFoundation from 'CoreFoundation';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * The methods adopted by the object you use to manage user interactions with items in a collection view.
 */
export interface UICollectionViewDelegate<UICollectionViewDelegate> extends UIScrollViewDelegate, NSObjectProtocol{
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldHighlightItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldHighlightItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didHighlightItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didHighlightItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didUnhighlightItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didUnhighlightItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldSelectItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldSelectItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldDeselectItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldDeselectItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didSelectItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didSelectItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didDeselectItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didDeselectItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel canPerformPrimaryActionForItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, canPerformPrimaryActionForItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel performPrimaryActionForItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, performPrimaryActionForItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel willDisplay
     * @paramLabel forItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, willDisplay: UIKit.UICollectionViewCell, forItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel willDisplaySupplementaryView
     * @paramLabel forElementKind
     * @paramLabel at
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, willDisplaySupplementaryView: UIKit.UICollectionReusableView, forElementKind: Swift.String, at: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didEndDisplaying
     * @paramLabel forItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didEndDisplaying: UIKit.UICollectionViewCell, forItemAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didEndDisplayingSupplementaryView
     * @paramLabel forElementOfKind
     * @paramLabel at
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didEndDisplayingSupplementaryView: UIKit.UICollectionReusableView, forElementOfKind: Swift.String, at: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldShowMenuForItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldShowMenuForItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel canPerformAction
     * @paramLabel forItemAt
     * @paramLabel withSender
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, canPerformAction: ObjectiveC.Selector, forItemAt: Foundation.IndexPath, withSender: any): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel performAction
     * @paramLabel forItemAt
     * @paramLabel withSender
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, performAction: ObjectiveC.Selector, forItemAt: Foundation.IndexPath, withSender: any): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel transitionLayoutForOldLayout
     * @paramLabel newLayout
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, transitionLayoutForOldLayout: UIKit.UICollectionViewLayout, newLayout: UIKit.UICollectionViewLayout): UIKit.UICollectionViewTransitionLayout;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel canFocusItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, canFocusItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldUpdateFocusIn
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldUpdateFocusIn: UIKit.UICollectionViewFocusUpdateContext): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didUpdateFocusIn
     * @paramLabel with
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didUpdateFocusIn: UIKit.UICollectionViewFocusUpdateContext, _with: UIKit.UIFocusAnimationCoordinator): void;
    /**
     * Asks the delegate for the index path of the cell that should be focused.
     * @paramLabel in
     */
    indexPathForPreferredFocusedView<UICollectionViewDelegate>(_in: UIKit.UICollectionView): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel selectionFollowsFocusForItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, selectionFollowsFocusForItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel targetIndexPathForMoveOfItemFromOriginalIndexPath
     * @paramLabel atCurrentIndexPath
     * @paramLabel toProposedIndexPath
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, targetIndexPathForMoveOfItemFromOriginalIndexPath: Foundation.IndexPath, atCurrentIndexPath: Foundation.IndexPath, toProposedIndexPath: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel targetIndexPathForMoveFromItemAt
     * @paramLabel toProposedIndexPath
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, targetIndexPathForMoveFromItemAt: Foundation.IndexPath, toProposedIndexPath: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel targetContentOffsetForProposedContentOffset
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, targetContentOffsetForProposedContentOffset: CoreFoundation.CGPoint): CoreFoundation.CGPoint;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel canEditItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, canEditItemAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldSpringLoadItemAt
     * @paramLabel with
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldSpringLoadItemAt: Foundation.IndexPath, _with: UIKit.UISpringLoadedInteractionContext): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel shouldBeginMultipleSelectionInteractionAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, shouldBeginMultipleSelectionInteractionAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel didBeginMultipleSelectionInteractionAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, didBeginMultipleSelectionInteractionAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate when the user stops using a two-finger pan gesture to select multiple items in a collection view.
     * @paramLabel _
     */
    collectionViewDidEndMultipleSelectionInteraction<UICollectionViewDelegate>(param1: UIKit.UICollectionView): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel contextMenuConfigurationForItemsAt
     * @paramLabel point
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, contextMenuConfigurationForItemsAt: Foundation.IndexPath[], point: CoreFoundation.CGPoint): UIKit.UIContextMenuConfiguration;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel contextMenuConfiguration
     * @paramLabel highlightPreviewForItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, contextMenuConfiguration: UIKit.UIContextMenuConfiguration, highlightPreviewForItemAt: Foundation.IndexPath): UIKit.UITargetedPreview;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel contextMenuConfiguration
     * @paramLabel dismissalPreviewForItemAt
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, contextMenuConfiguration: UIKit.UIContextMenuConfiguration, dismissalPreviewForItemAt: Foundation.IndexPath): UIKit.UITargetedPreview;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel willPerformPreviewActionForMenuWith
     * @paramLabel animator
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, willPerformPreviewActionForMenuWith: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionCommitAnimating): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel willDisplayContextMenu
     * @paramLabel animator
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, willDisplayContextMenu: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel willEndContextMenuInteraction
     * @paramLabel animator
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, willEndContextMenuInteraction: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel sceneActivationConfigurationForItemAt
     * @paramLabel point
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, sceneActivationConfigurationForItemAt: Foundation.IndexPath, point: CoreFoundation.CGPoint): UIKit.UIWindowScene.ActivationConfiguration;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel contextMenuConfigurationForItemAt
     * @paramLabel point
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, contextMenuConfigurationForItemAt: Foundation.IndexPath, point: CoreFoundation.CGPoint): UIKit.UIContextMenuConfiguration;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel previewForHighlightingContextMenuWithConfiguration
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, previewForHighlightingContextMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
    /**
     * Tells the delegate to perform the specified action on an item in the collection view. 
     * @paramLabel _
     * @paramLabel previewForDismissingContextMenuWithConfiguration
     */
    collectionView<UICollectionViewDelegate>(param1: UIKit.UICollectionView, previewForDismissingContextMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
}