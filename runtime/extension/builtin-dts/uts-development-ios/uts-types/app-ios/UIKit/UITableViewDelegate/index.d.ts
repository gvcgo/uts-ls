import * as CoreFoundation from 'CoreFoundation';
import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * Methods for managing selections, configuring section headers and footers, deleting and reordering cells, and performing other actions in a table view.
 */
export interface UITableViewDelegate<UITableViewDelegate> extends UIScrollViewDelegate, NSObjectProtocol{
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willDisplay
     * @paramLabel forRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willDisplay: UIKit.UITableViewCell, forRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willDisplayHeaderView
     * @paramLabel forSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willDisplayHeaderView: UIKit.UIView, forSection: Swift.Int): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willDisplayFooterView
     * @paramLabel forSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willDisplayFooterView: UIKit.UIView, forSection: Swift.Int): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didEndDisplaying
     * @paramLabel forRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didEndDisplaying: UIKit.UITableViewCell, forRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didEndDisplayingHeaderView
     * @paramLabel forSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didEndDisplayingHeaderView: UIKit.UIView, forSection: Swift.Int): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didEndDisplayingFooterView
     * @paramLabel forSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didEndDisplayingFooterView: UIKit.UIView, forSection: Swift.Int): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel heightForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, heightForRowAt: Foundation.IndexPath): CoreGraphics.CGFloat;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel heightForHeaderInSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, heightForHeaderInSection: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel heightForFooterInSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, heightForFooterInSection: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel estimatedHeightForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, estimatedHeightForRowAt: Foundation.IndexPath): CoreGraphics.CGFloat;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel estimatedHeightForHeaderInSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, estimatedHeightForHeaderInSection: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel estimatedHeightForFooterInSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, estimatedHeightForFooterInSection: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel viewForHeaderInSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, viewForHeaderInSection: Swift.Int): UIKit.UIView;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel viewForFooterInSection
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, viewForFooterInSection: Swift.Int): UIKit.UIView;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel accessoryButtonTappedForRowWith
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, accessoryButtonTappedForRowWith: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel shouldHighlightRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, shouldHighlightRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didHighlightRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didHighlightRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didUnhighlightRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didUnhighlightRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willSelectRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willSelectRowAt: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willDeselectRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willDeselectRowAt: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didSelectRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didSelectRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didDeselectRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didDeselectRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel canPerformPrimaryActionForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, canPerformPrimaryActionForRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel performPrimaryActionForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, performPrimaryActionForRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel editingStyleForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, editingStyleForRowAt: Foundation.IndexPath): UIKit.UITableViewCell.EditingStyle;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel titleForDeleteConfirmationButtonForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, titleForDeleteConfirmationButtonForRowAt: Foundation.IndexPath): Swift.String;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel editActionsForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, editActionsForRowAt: Foundation.IndexPath): UIKit.UITableViewRowAction[];
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel leadingSwipeActionsConfigurationForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, leadingSwipeActionsConfigurationForRowAt: Foundation.IndexPath): UIKit.UISwipeActionsConfiguration;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel trailingSwipeActionsConfigurationForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, trailingSwipeActionsConfigurationForRowAt: Foundation.IndexPath): UIKit.UISwipeActionsConfiguration;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel shouldIndentWhileEditingRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, shouldIndentWhileEditingRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willBeginEditingRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willBeginEditingRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didEndEditingRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didEndEditingRowAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel targetIndexPathForMoveFromRowAt
     * @paramLabel toProposedIndexPath
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, targetIndexPathForMoveFromRowAt: Foundation.IndexPath, toProposedIndexPath: Foundation.IndexPath): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel indentationLevelForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, indentationLevelForRowAt: Foundation.IndexPath): Swift.Int;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel shouldShowMenuForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, shouldShowMenuForRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel canPerformAction
     * @paramLabel forRowAt
     * @paramLabel withSender
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, canPerformAction: ObjectiveC.Selector, forRowAt: Foundation.IndexPath, withSender: any): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel performAction
     * @paramLabel forRowAt
     * @paramLabel withSender
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, performAction: ObjectiveC.Selector, forRowAt: Foundation.IndexPath, withSender: any): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel canFocusRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, canFocusRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel shouldUpdateFocusIn
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, shouldUpdateFocusIn: UIKit.UITableViewFocusUpdateContext): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didUpdateFocusIn
     * @paramLabel with
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didUpdateFocusIn: UIKit.UITableViewFocusUpdateContext, _with: UIKit.UIFocusAnimationCoordinator): void;
    /**
     * Asks the delegate for the table view’s index path for the preferred focused view.
     * @paramLabel in
     */
    indexPathForPreferredFocusedView<UITableViewDelegate>(_in: UIKit.UITableView): Foundation.IndexPath;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel selectionFollowsFocusForRowAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, selectionFollowsFocusForRowAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel shouldSpringLoadRowAt
     * @paramLabel with
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, shouldSpringLoadRowAt: Foundation.IndexPath, _with: UIKit.UISpringLoadedInteractionContext): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel shouldBeginMultipleSelectionInteractionAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, shouldBeginMultipleSelectionInteractionAt: Foundation.IndexPath): Swift.Bool;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel didBeginMultipleSelectionInteractionAt
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, didBeginMultipleSelectionInteractionAt: Foundation.IndexPath): void;
    /**
     * Tells the delegate when the user stops using a two-finger pan gesture to select multiple rows in a table view.
     * @paramLabel _
     */
    tableViewDidEndMultipleSelectionInteraction<UITableViewDelegate>(param1: UIKit.UITableView): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel contextMenuConfigurationForRowAt
     * @paramLabel point
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, contextMenuConfigurationForRowAt: Foundation.IndexPath, point: CoreFoundation.CGPoint): UIKit.UIContextMenuConfiguration;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel previewForHighlightingContextMenuWithConfiguration
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, previewForHighlightingContextMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel previewForDismissingContextMenuWithConfiguration
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, previewForDismissingContextMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willPerformPreviewActionForMenuWith
     * @paramLabel animator
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willPerformPreviewActionForMenuWith: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionCommitAnimating): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willDisplayContextMenu
     * @paramLabel animator
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willDisplayContextMenu: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * Tells the delegate to perform the primary action for the row at the specified index path.
     * @paramLabel _
     * @paramLabel willEndContextMenuInteraction
     * @paramLabel animator
     */
    tableView<UITableViewDelegate>(param1: UIKit.UITableView, willEndContextMenuInteraction: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
}