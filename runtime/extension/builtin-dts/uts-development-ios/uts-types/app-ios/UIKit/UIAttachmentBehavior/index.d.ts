export * from "./AttachmentType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A relationship between two dynamic items, or between a dynamic item and an anchor point.  
 */
export class UIAttachmentBehavior extends UIKit.UIDynamicBehavior{
    /**
     * Initializes an attachment behavior that connects a specified point in one dynamic item to a specified point in another dynamic item. 
     * @paramLabel item
     * @paramLabel attachedToAnchor
     */
    constructor(item: UIKit.UIDynamicItem, attachedToAnchor: CoreFoundation.CGPoint);
    /**
     * Initializes an attachment behavior that connects a specified point in one dynamic item to a specified point in another dynamic item. 
     * @paramLabel item
     * @paramLabel offsetFromCenter
     * @paramLabel attachedToAnchor
     */
    constructor(item: UIKit.UIDynamicItem, offsetFromCenter: UIKit.UIOffset, attachedToAnchor: CoreFoundation.CGPoint);
    /**
     * Initializes an attachment behavior that connects a specified point in one dynamic item to a specified point in another dynamic item. 
     * @paramLabel item
     * @paramLabel attachedTo
     */
    constructor(item: UIKit.UIDynamicItem, attachedTo: UIKit.UIDynamicItem);
    /**
     * Initializes an attachment behavior that connects a specified point in one dynamic item to a specified point in another dynamic item. 
     * @paramLabel item
     * @paramLabel offsetFromCenter
     * @paramLabel attachedTo
     * @paramLabel offsetFromCenter
     */
    constructor(item: UIKit.UIDynamicItem, offsetFromCenter: UIKit.UIOffset, attachedTo: UIKit.UIDynamicItem, offsetFromCenter: UIKit.UIOffset);
    /**
     * Creates and returns an attachment behavior where two items are fixed to points that slide along the specified axis. 
     * @paramLabel with
     * @paramLabel attachedTo
     * @paramLabel attachmentAnchor
     * @paramLabel axisOfTranslation
     */
    static slidingAttachment(_with: UIKit.UIDynamicItem, attachedTo: UIKit.UIDynamicItem, attachmentAnchor: CoreFoundation.CGPoint, axisOfTranslation: CoreFoundation.CGVector): UIAttachmentBehavior;
    /**
     * Creates and returns an attachment behavior where two items are fixed to points that slide along the specified axis. 
     * @paramLabel with
     * @paramLabel attachmentAnchor
     * @paramLabel axisOfTranslation
     */
    static slidingAttachment(_with: UIKit.UIDynamicItem, attachmentAnchor: CoreFoundation.CGPoint, axisOfTranslation: CoreFoundation.CGVector): UIAttachmentBehavior;
    /**
     * Creates and returns an attachment behavior object where two items are constrained by a maximum distance from one another. 
     * @paramLabel with
     * @paramLabel offsetFromCenter
     * @paramLabel attachedTo
     * @paramLabel offsetFromCenter
     */
    static limitAttachment(_with: UIKit.UIDynamicItem, offsetFromCenter: UIKit.UIOffset, attachedTo: UIKit.UIDynamicItem, offsetFromCenter: UIKit.UIOffset): UIAttachmentBehavior;
    /**
     * Creates and returns an attachment behavior where the two items are fixed together through the specified anchor point.
     * @paramLabel with
     * @paramLabel attachedTo
     * @paramLabel attachmentAnchor
     */
    static fixedAttachment(_with: UIKit.UIDynamicItem, attachedTo: UIKit.UIDynamicItem, attachmentAnchor: CoreFoundation.CGPoint): UIAttachmentBehavior;
    /**
     * Creates and returns an attachment behavior where the two items are pinned to, and move around, an anchor point 
     * @paramLabel with
     * @paramLabel attachedTo
     * @paramLabel attachmentAnchor
     */
    static pinAttachment(_with: UIKit.UIDynamicItem, attachedTo: UIKit.UIDynamicItem, attachmentAnchor: CoreFoundation.CGPoint): UIAttachmentBehavior;
    /**
     * The dynamic items connected by the attachment behavior.
     */
    items: UIKit.UIDynamicItem[]
    /**
     * The type of the attachment behavior.
     */
    attachedBehaviorType: UIKit.UIAttachmentBehavior.AttachmentType
    /**
     * The anchor point for the attachment behavior, if any.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * The distance, in points, between the two attachment points of the attachment behavior.
     */
    length: CoreGraphics.CGFloat
    /**
     * The amount of damping to apply to the attachment behavior.
     */
    damping: CoreGraphics.CGFloat
    /**
     * The frequency of oscillation for the attachment behavior.
     */
    frequency: CoreGraphics.CGFloat
    /**
     * The amount of force needed to overcome rotational forces around an anchor point.
     */
    frictionTorque: CoreGraphics.CGFloat
    /**
     * The range of motion for the attachment behavior. 
     */
    attachmentRange: UIKit.UIFloatRange
    /**
     * Initializes an attachment behavior that connects a specified point in one dynamic item to a specified point in another dynamic item. 
     */
    constructor();
}