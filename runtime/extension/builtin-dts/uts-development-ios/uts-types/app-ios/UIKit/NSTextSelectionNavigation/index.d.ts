export * from "./LayoutOrientation"
export * from "./WritingDirection"
export * from "./Modifier"
export * from "./Destination"
export * from "./Direction"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An interface used to expose methods for obtaining results from actions performed on text selections.
 */
export class NSTextSelectionNavigation extends ObjectiveC.NSObject{
    /**
     * Creates a new object using the text selection data source you provide.
     * @paramLabel dataSource
     */
    constructor(dataSource: UIKit.NSTextSelectionDataSource);
    /**
     * The data source associated with this selection navigation.
     */
    textSelectionDataSource: UIKit.NSTextSelectionDataSource
    /**
     * Determines if the instance could produce selections with multiple noncontiguous selections.
     */
    allowsNonContiguousRanges: Swift.Bool
    /**
     * Determines if the framework rotates the coordinate system to match the layout orientation.
     */
    rotatesCoordinateSystemForLayoutOrientation: Swift.Bool
    /**
     * Flushes cached layout information.
     */
    flushLayoutCache(): void;
    /**
     * Returns a new selection that results from applying the navigation operations you specify to the text selection you provide.
     * @paramLabel for
     * @paramLabel direction
     * @paramLabel destination
     * @paramLabel extending
     * @paramLabel confined
     */
    destinationSelection(_for: UIKit.NSTextSelection, direction: UIKit.NSTextSelectionNavigation.Direction, destination: UIKit.NSTextSelectionNavigation.Destination, extending: Swift.Bool, confined: Swift.Bool): UIKit.NSTextSelection;
    /**
     * Returns an array of text selections produced by a tap or click at the point you specify.
     * @paramLabel interactingAt
     * @paramLabel inContainerAt
     * @paramLabel anchors
     * @paramLabel modifiers
     * @paramLabel selecting
     * @paramLabel bounds
     */
    textSelections(interactingAt: CoreFoundation.CGPoint, inContainerAt: UIKit.NSTextLocation, anchors: UIKit.NSTextSelection[], modifiers: UIKit.NSTextSelectionNavigation.Modifier, selecting: Swift.Bool, bounds: CoreFoundation.CGRect): UIKit.NSTextSelection[];
    /**
     * Returns a text selection expanded to the nearest boundaries for the selection granularity and enclosing text selection text ranges you specify.
     * @paramLabel for
     * @paramLabel enclosing
     */
    textSelection(_for: UIKit.NSTextSelection.Granularity, enclosing: UIKit.NSTextSelection): UIKit.NSTextSelection;
    /**
     * Returns a text selection expanded to the nearest boundaries for the selection granularity and enclosing text selection text ranges you specify.
     * @paramLabel for
     * @paramLabel enclosing
     * @paramLabel inContainerAt
     */
    textSelection(_for: UIKit.NSTextSelection.Granularity, enclosing: CoreFoundation.CGPoint, inContainerAt: UIKit.NSTextLocation): UIKit.NSTextSelection;
    /**
     * Returns the location for inserting the next input depending on the state of the current and secondary selections.
     * @paramLabel for
     * @paramLabel writingDirection
     */
    resolvedInsertionLocation(_for: UIKit.NSTextSelection, writingDirection: UIKit.NSTextSelectionNavigation.WritingDirection): UIKit.NSTextLocation;
    /**
     * Returns the ranges for deleting the text based on the current selection and movement arguments.
     * @paramLabel for
     * @paramLabel direction
     * @paramLabel destination
     * @paramLabel allowsDecomposition
     */
    deletionRanges(_for: UIKit.NSTextSelection, direction: UIKit.NSTextSelectionNavigation.Direction, destination: UIKit.NSTextSelectionNavigation.Destination, allowsDecomposition: Swift.Bool): UIKit.NSTextRange[];
}