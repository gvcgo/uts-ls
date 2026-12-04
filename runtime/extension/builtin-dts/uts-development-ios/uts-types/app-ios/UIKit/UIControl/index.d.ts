export * from "./State"
export * from "./ContentHorizontalAlignment"
export * from "./ContentVerticalAlignment"
export * from "./Event"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * The base class for controls, which are visual elements that convey a specific action or intention in response to user interactions.
 */
export class UIControl extends UIKit.UIView{
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * A Boolean value indicating whether the control is in the enabled state.
     */
    isEnabled: Swift.Bool
    /**
     * A Boolean value indicating whether the control is in the selected state.
     */
    isSelected: Swift.Bool
    /**
     * A Boolean value indicating whether the control draws a highlight.
     */
    isHighlighted: Swift.Bool
    /**
     * The vertical alignment of content within the control’s bounds.
     */
    contentVerticalAlignment: UIKit.UIControl.ContentVerticalAlignment
    /**
     * The horizontal alignment of content within the control’s bounds.
     */
    contentHorizontalAlignment: UIKit.UIControl.ContentHorizontalAlignment
    /**
     * The horizontal alignment currently in effect for the control.
     */
    effectiveContentHorizontalAlignment: UIKit.UIControl.ContentHorizontalAlignment
    /**
     * The state of the control, specified as a bit mask value.
     */
    state: UIKit.UIControl.State
    /**
     * A Boolean value indicating whether the control is currently tracking touch events.
     */
    isTracking: Swift.Bool
    /**
     * A Boolean value indicating whether a tracked touch event is currently inside the control’s bounds.
     */
    isTouchInside: Swift.Bool
    /**
     * Called when a touch event enters the control’s bounds.
     * @paramLabel _
     * @paramLabel with
     */
    beginTracking(param1: UIKit.UITouch, _with: UIKit.UIEvent): Swift.Bool;
    /**
     * Called when a touch event for the control updates.
     * @paramLabel _
     * @paramLabel with
     */
    continueTracking(param1: UIKit.UITouch, _with: UIKit.UIEvent): Swift.Bool;
    /**
     * Called when a touch event associated with the control ends. 
     * @paramLabel _
     * @paramLabel with
     */
    endTracking(param1: UIKit.UITouch, _with: UIKit.UIEvent): void;
    /**
     * Tells the control to cancel tracking related to the specified event.
     * @paramLabel with
     */
    cancelTracking(_with: UIKit.UIEvent): void;
    /**
     * Associates a target object and action method with the control.
     * @paramLabel _
     * @paramLabel action
     * @paramLabel for
     */
    addTarget(param1: any, action: ObjectiveC.Selector, _for: UIKit.UIControl.Event): void;
    /**
     * Stops the delivery of events to the specified target object.
     * @paramLabel _
     * @paramLabel action
     * @paramLabel for
     */
    removeTarget(param1: any, action: ObjectiveC.Selector, _for: UIKit.UIControl.Event): void;
    /**
     * @paramLabel _
     * @paramLabel for
     */
    addAction(param1: UIKit.UIAction, _for: UIKit.UIControl.Event): void;
    /**
     * @paramLabel _
     * @paramLabel for
     */
    removeAction(param1: UIKit.UIAction, _for: UIKit.UIControl.Event): void;
    /**
     * @paramLabel identifiedBy
     * @paramLabel for
     */
    removeAction(identifiedBy: UIKit.UIAction.Identifier, _for: UIKit.UIControl.Event): void;
    /**
     * Returns all target objects associated with the control.
     */
    allTargets: Swift.Set<Swift.AnyHashable>
    /**
     * Returns the events for which the control has associated actions.
     */
    allControlEvents: UIKit.UIControl.Event
    /**
     * Returns the actions performed on a target object when the specified event occurs.
     * @paramLabel forTarget
     * @paramLabel forControlEvent
     */
    actions(forTarget: any, forControlEvent: UIKit.UIControl.Event): Swift.String[];
    /**
     * Calls the specified action method.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel for
     */
    sendAction(param1: ObjectiveC.Selector, to: any, _for: UIKit.UIEvent): void;
    /**
     * Calls the specified action method.
     * @paramLabel _
     */
    sendAction(param1: UIKit.UIAction): void;
    /**
     * Calls the action methods associated with the specified events.
     * @paramLabel for
     */
    sendActions(_for: UIKit.UIControl.Event): void;
    contextMenuInteraction: UIKit.UIContextMenuInteraction
    isContextMenuInteractionEnabled: Swift.Bool
    showsMenuAsPrimaryAction: Swift.Bool
    /**
     * @paramLabel for
     */
    menuAttachmentPoint(_for: UIKit.UIContextMenuConfiguration): CoreFoundation.CGPoint;
    /**
     * The default text to display in the control’s tooltip.
     */
    toolTip: Swift.String
    /**
     * The tooltip interaction associated with the control.
     */
    toolTipInteraction: UIKit.UIToolTipInteraction
    constructor();
    /**
     * @paramLabel _
     * @paramLabel configurationForMenuAtLocation
     */
    contextMenuInteraction(param1: UIKit.UIContextMenuInteraction, configurationForMenuAtLocation: CoreFoundation.CGPoint): UIKit.UIContextMenuConfiguration;
    /**
     * @paramLabel _
     * @paramLabel previewForHighlightingMenuWithConfiguration
     */
    contextMenuInteraction(param1: UIKit.UIContextMenuInteraction, previewForHighlightingMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
    /**
     * @paramLabel _
     * @paramLabel previewForDismissingMenuWithConfiguration
     */
    contextMenuInteraction(param1: UIKit.UIContextMenuInteraction, previewForDismissingMenuWithConfiguration: UIKit.UIContextMenuConfiguration): UIKit.UITargetedPreview;
    /**
     * @paramLabel _
     * @paramLabel willDisplayMenuFor
     * @paramLabel animator
     */
    contextMenuInteraction(param1: UIKit.UIContextMenuInteraction, willDisplayMenuFor: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * @paramLabel _
     * @paramLabel willEndFor
     * @paramLabel animator
     */
    contextMenuInteraction(param1: UIKit.UIContextMenuInteraction, willEndFor: UIKit.UIContextMenuConfiguration, animator: UIKit.UIContextMenuInteractionAnimating): void;
    /**
     * @paramLabel _
     */
    enumerateEventHandlers(param1: (param0: [UIKit.UIAction, [any, ObjectiveC.Selector], UIKit.UIControl.Event, Swift.Bool])=> void): void;
}