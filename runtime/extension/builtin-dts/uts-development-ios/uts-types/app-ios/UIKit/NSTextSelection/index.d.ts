export * from "./Affinity"
export * from "./Granularity"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A class that represents a single logical selection context that corresponds to an insertion point.
 */
export class NSTextSelection extends ObjectiveC.NSObject{
    /**
     * Creates a test selection from data in an unarchiver.
     * @paramLabel _
     * @paramLabel affinity
     * @paramLabel granularity
     */
    constructor(param1: UIKit.NSTextRange[], affinity: UIKit.NSTextSelection.Affinity, granularity: UIKit.NSTextSelection.Granularity);
    /**
     * Creates a test selection from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a test selection from data in an unarchiver.
     * @paramLabel range
     * @paramLabel affinity
     * @paramLabel granularity
     */
    constructor(range: UIKit.NSTextRange, affinity: UIKit.NSTextSelection.Affinity, granularity: UIKit.NSTextSelection.Granularity);
    /**
     * Creates a test selection from data in an unarchiver.
     * @paramLabel _
     * @paramLabel affinity
     */
    constructor(param1: UIKit.NSTextLocation, affinity: UIKit.NSTextSelection.Affinity);
    /**
     * Represents an array of noncontiguous logical ranges in the selection.
     */
    textRanges: UIKit.NSTextRange[]
    /**
     * The granularity of the selection.
     */
    granularity: UIKit.NSTextSelection.Granularity
    /**
     * Returns the selection affinity of the text selection.
     */
    affinity: UIKit.NSTextSelection.Affinity
    /**
     * A Boolean value that indicates transient text selection during drag handling.
     */
    isTransient: Swift.Bool
    /**
     * Represents the anchor position offset from the beginning of a line fragment in the visual order for the initial tap or click location.
     */
    anchorPositionOffset: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the framework interprets the selection as logical or visual.
     */
    isLogical: Swift.Bool
    /**
     * Specifies the secondary character location when user taps or clicks at a directional boundary.
     */
    secondarySelectionLocation: UIKit.NSTextLocation
    /**
     * The template attributes the framework uses for characters that replace the contents of this selection.
     */
    typingAttributes: 
    /**
     * Creates a subselection of the current text selection with the ranges you specify.
     * @paramLabel _
     */
    textSelection(param1: UIKit.NSTextRange[]): UIKit.NSTextSelection;
}