export * from "./appearance"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * An interaction object that you use to display relevant actions for your content.
 */
export class UIContextMenuInteraction extends ObjectiveC.NSObject{
    /**
     * The object that provides the preview and contextual menu for your content and responds to interaction-related events.
     */
    delegate: UIKit.UIContextMenuInteractionDelegate
    /**
     * The appearance of the context menu.
     */
    menuAppearance: UIKit.UIContextMenuInteraction.appearance
    /**
     * Creates a context menu interaction object with the specified delegate object.
     * @paramLabel delegate
     */
    constructor(delegate: UIKit.UIContextMenuInteractionDelegate);
    /**
     * Returns the location of the user interaction in the specified view's coordinate system.
     * @paramLabel in
     */
    location(_in: UIKit.UIView): CoreFoundation.CGPoint;
    /**
     * Updates the currently visible menu.
     * @paramLabel _
     */
    updateVisibleMenu(param1: (param0: (UIKit.UIMenu))=> UIKit.UIMenu): void;
    /**
     * Dismisses the context menu.
     */
    dismissMenu(): void;
}