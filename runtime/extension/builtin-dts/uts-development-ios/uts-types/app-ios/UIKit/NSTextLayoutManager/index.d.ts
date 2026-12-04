export * from "./SegmentOptions"
export * from "./SegmentType"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The primary class that you use to manage text layout and presentation for custom text displays.
 */
export class NSTextLayoutManager extends ObjectiveC.NSObject{
    /**
     * Creates a new text layout manager with the coder you provide.
     */
    constructor();
    /**
     * Creates a new text layout manager with the coder you provide.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The delegate for the text layout manager object.
     */
    delegate: UIKit.NSTextLayoutManagerDelegate
    /**
     * A Boolean value that controls whether the framework uses the leading information specified by the font when laying out text.
     */
    usesFontLeading: Swift.Bool
    /**
     * A Boolean value that controls internal security analysis for malicious inputs and activates defensive behaviors.
     */
    limitsLayoutForSuspiciousContents: Swift.Bool
    /**
     * A Boolean values that controls whether the text layout manager attempts to hyphenate when wrapping lines.
     */
    usesHyphenation: Swift.Bool
    /**
     * Returns the text content manager associated with this text layout manager.
     */
    textContentManager: UIKit.NSTextContentManager
    /**
     * Replaces the current text content manager with a new one you provide.
     * @paramLabel _
     */
    replace(param1: UIKit.NSTextContentManager): void;
    /**
     * The text container object that provides geometric information for the layout destination.
     */
    textContainer: UIKit.NSTextContainer
    /**
     * Returns the usage bounds for the text container.
     */
    usageBoundsForTextContainer: CoreFoundation.CGRect
    /**
     * Returns text viewport layout controller associated with the layout manager’s text container.
     */
    textViewportLayoutController: UIKit.NSTextViewportLayoutController
    /**
     * The queue that the framework dispatches layout operations on.
     */
    layoutQueue: Foundation.OperationQueue
    /**
     * Performs the layout for specified text range.
     * @paramLabel for
     */
    ensureLayout(_for: UIKit.NSTextRange): void;
    /**
     * Performs the layout for specified text range.
     * @paramLabel for
     */
    ensureLayout(_for: CoreFoundation.CGRect): void;
    /**
     * Invalidates the layout information for specified text range.
     * @paramLabel for
     */
    invalidateLayout(_for: UIKit.NSTextRange): void;
    /**
     * Returns the text layout fragment at the position you specify in the text container.
     * @paramLabel for
     */
    textLayoutFragment(_for: CoreFoundation.CGPoint): UIKit.NSTextLayoutFragment;
    /**
     * Returns the text layout fragment at the position you specify in the text container.
     * @paramLabel for
     */
    textLayoutFragment(_for: UIKit.NSTextLocation): UIKit.NSTextLayoutFragment;
    /**
     * Enumerates the text layout fragments starting at the specified location.
     * @paramLabel from
     * @paramLabel options
     * @paramLabel using
     */
    enumerateTextLayoutFragments(from: UIKit.NSTextLocation, options: UIKit.NSTextLayoutFragment.EnumerationOptions, using: (param0: (UIKit.NSTextLayoutFragment))=> Swift.Bool): UIKit.NSTextLocation;
    /**
     * An array of text selections associated by the text layout manager.
     */
    textSelections: UIKit.NSTextSelection[]
    /**
     * Returns a text selection manager configured to have the text layout manager as its data source.
     */
    textSelectionNavigation: UIKit.NSTextSelectionNavigation
    /**
     * Enumerates the rendering attributes from a location you specify.
     * @paramLabel from
     * @paramLabel reverse
     * @paramLabel using
     */
    enumerateRenderingAttributes(from: UIKit.NSTextLocation, reverse: Swift.Bool, using: (param0: [UIKit.NSTextLayoutManager, , UIKit.NSTextRange])=> Swift.Bool): void;
    /**
     * Sets the rendering attributes for the range you specify.
     * @paramLabel _
     * @paramLabel for
     */
    setRenderingAttributes(param1: , _for: UIKit.NSTextRange): void;
    /**
     * Sets the rendering attribute for the value and range you specify.
     * @paramLabel _
     * @paramLabel value
     * @paramLabel for
     */
    addRenderingAttribute(param1: Foundation.NSAttributedString.Key, value: any, _for: UIKit.NSTextRange): void;
    /**
     * Removes the rendering attribute from the specified text range.
     * @paramLabel _
     * @paramLabel for
     */
    removeRenderingAttribute(param1: Foundation.NSAttributedString.Key, _for: UIKit.NSTextRange): void;
    /**
     * Invalidates the rendering attributes of the specified text range.
     * @paramLabel for
     */
    invalidateRenderingAttributes(_for: UIKit.NSTextRange): void;
    /**
     * A callback block that the framework invokes whenever the text layout manager needs to validate the rendering attributes for the range.
     */
    renderingAttributesValidator: (param0: [UIKit.NSTextLayoutManager, UIKit.NSTextLayoutFragment])=> void
    /**
     * Returns the default set of attributes for rendering a link.
     */
    static linkRenderingAttributes: 
    /**
     * Returns a dictionary of rendering attributes for rendering a link.
     * @paramLabel forLink
     * @paramLabel at
     */
    renderingAttributes(forLink: any, at: UIKit.NSTextLocation): ;
    /**
     * Enumerates text segments of a specific type and in the text range you provide.
     * @paramLabel in
     * @paramLabel type
     * @paramLabel options
     * @paramLabel using
     */
    enumerateTextSegments(_in: UIKit.NSTextRange, type: UIKit.NSTextLayoutManager.SegmentType, options: UIKit.NSTextLayoutManager.SegmentOptions, using: (param0: [UIKit.NSTextRange, CoreFoundation.CGRect, CoreGraphics.CGFloat, UIKit.NSTextContainer])=> Swift.Bool): void;
    /**
     * Replaces content at the location you specify with the text elements string you provide.
     * @paramLabel in
     * @paramLabel with
     */
    replaceContents(_in: UIKit.NSTextRange, _with: UIKit.NSTextElement[]): void;
    /**
     * Replaces content at the location you specify with the text elements string you provide.
     * @paramLabel in
     * @paramLabel with
     */
    replaceContents(_in: UIKit.NSTextRange, _with: Foundation.NSAttributedString): void;
}