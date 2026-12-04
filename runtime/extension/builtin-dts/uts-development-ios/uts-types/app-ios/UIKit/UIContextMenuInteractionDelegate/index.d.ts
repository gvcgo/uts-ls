import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The methods for providing the set of actions to perform on your content, and for customizing the preview of that content.
 */
export interface UIContextMenuInteractionDelegate<UIContextMenuInteractionDelegate> extends NSObjectProtocol{
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel configurationForMenuAtLocation
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, configurationForMenuAtLocation: CoreFoundation.CGPoint): UIKit.UIContextMenuConfiguration;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel configuration
     * @paramLabel highlightPreviewForItemWithIdentifier
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, configuration: UIKit.UIContextMenuConfiguration, highlightPreviewForItemWithIdentifier: Foundation.NSCopying): UIKit.UITargetedPreview;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel configuration
     * @paramLabel dismissalPreviewForItemWithIdentifier
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, configuration: UIKit.UIContextMenuConfiguration, dismissalPreviewForItemWithIdentifier: Foundation.NSCopying): UIKit.UITargetedPreview;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel willPerformPreviewActionForMenuWith
     * @paramLabel animator
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, willPerformPreviewActionForMenuWith: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionCommitAnimating): void;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel willDisplayMenuFor
     * @paramLabel animator
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, willDisplayMenuFor: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel willEndFor
     * @paramLabel animator
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, willEndFor: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel previewForHighlightingMenuWithConfiguration
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, previewForHighlightingMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
    /**
     * Returns the destination view to use when animating the appearance of the preview interface.
     * @paramLabel _
     * @paramLabel previewForDismissingMenuWithConfiguration
     */
    contextMenuInteraction<UIContextMenuInteractionDelegate>(param1: UIKit.UIContextMenuInteraction, previewForDismissingMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
}