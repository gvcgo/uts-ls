import * as UIKit from 'UIKit';

/**
 * Methods adopted by system-supplied animator objects when committing preview-related animations.
 */
export interface UIContextMenuInteractionCommitAnimating<UIContextMenuInteractionCommitAnimating> extends UIContextMenuInteractionAnimating, NSObjectProtocol{
    /**
     * The preferred animation style triggered when the user taps the preview.
     */
    preferredCommitStyle: UIKit.UIContextMenuInteractionCommitStyle
}