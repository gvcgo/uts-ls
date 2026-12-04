export * from "./Segment"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * A horizontal control that consists of multiple segments, each segment functioning as a discrete button.
 */
export class UISegmentedControl extends UIKit.UIControl{
    /**
     * Creates a segmented control with data from an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a segmented control with data from an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a segmented control with data from an unarchiver.
     * @paramLabel items
     */
    constructor(items: any[]);
    /**
     * Creates a segmented control with data from an unarchiver.
     * @paramLabel frame
     * @paramLabel actions
     */
    constructor(frame: CoreFoundation.CGRect, actions: UIKit.UIAction[]);
    /**
     * Inserts a segment at the position you specify and gives it a title as content.
     * @paramLabel action
     * @paramLabel at
     * @paramLabel animated
     */
    insertSegment(action: UIKit.UIAction, at: Swift.Int, animated: Swift.Bool): void;
    /**
     * Sets the action for the segment at the index you specify.
     * @paramLabel _
     * @paramLabel forSegmentAt
     */
    setAction(param1: UIKit.UIAction, forSegmentAt: Swift.Int): void;
    /**
     * Fetches the action of the segment at the index you specify, if one exists.
     * @paramLabel at
     */
    actionForSegment(at: Swift.Int): UIKit.UIAction;
    /**
     * The index of a segment with an action that has an identifier matching the identifier you specify.
     * @paramLabel identifiedBy
     */
    segmentIndex(identifiedBy: UIKit.UIAction.Identifier): Swift.Int;
    /**
     * A Boolean value that determines whether segments in the segmented control show selected state.
     */
    isMomentary: Swift.Bool
    /**
     * Returns the number of segments the segmented control has.
     */
    numberOfSegments: Swift.Int
    /**
     * Indicates whether the control attempts to adjust segment widths based on their content widths.
     */
    apportionsSegmentWidthsByContent: Swift.Bool
    /**
     * Inserts a segment at the position you specify and gives it a title as content.
     * @paramLabel withTitle
     * @paramLabel at
     * @paramLabel animated
     */
    insertSegment(withTitle: Swift.String, at: Swift.Int, animated: Swift.Bool): void;
    /**
     * Inserts a segment at the position you specify and gives it a title as content.
     * @paramLabel with
     * @paramLabel at
     * @paramLabel animated
     */
    insertSegment(_with: UIKit.UIImage, at: Swift.Int, animated: Swift.Bool): void;
    /**
     * Removes the segment you specify from the segmented control, optionally animating the transition.
     * @paramLabel at
     * @paramLabel animated
     */
    removeSegment(at: Swift.Int, animated: Swift.Bool): void;
    /**
     * Removes all segments of the segmented control.
     */
    removeAllSegments(): void;
    /**
     * Sets the title of a segment. 
     * @paramLabel _
     * @paramLabel forSegmentAt
     */
    setTitle(param1: Swift.String, forSegmentAt: Swift.Int): void;
    /**
     * Returns the title of the specified segment.
     * @paramLabel at
     */
    titleForSegment(at: Swift.Int): Swift.String;
    /**
     * Sets the content of a segment to a given image.
     * @paramLabel _
     * @paramLabel forSegmentAt
     */
    setImage(param1: UIKit.UIImage, forSegmentAt: Swift.Int): void;
    /**
     * Returns the image for a specific segment.
     * @paramLabel at
     */
    imageForSegment(at: Swift.Int): UIKit.UIImage;
    /**
     * Sets the width of the segment at the index you specify.
     * @paramLabel _
     * @paramLabel forSegmentAt
     */
    setWidth(param1: CoreGraphics.CGFloat, forSegmentAt: Swift.Int): void;
    /**
     * Returns the width of the segment at the index you specify.
     * @paramLabel at
     */
    widthForSegment(at: Swift.Int): CoreGraphics.CGFloat;
    /**
     * Adjusts the offset for drawing the content (image or text) of the specified segment.
     * @paramLabel _
     * @paramLabel forSegmentAt
     */
    setContentOffset(param1: CoreFoundation.CGSize, forSegmentAt: Swift.Int): void;
    /**
     * Returns the offset for drawing the content (image or text) of the segment you specify.
     * @paramLabel at
     */
    contentOffsetForSegment(at: Swift.Int): CoreFoundation.CGSize;
    /**
     * Enables the segment you specify.
     * @paramLabel _
     * @paramLabel forSegmentAt
     */
    setEnabled(param1: Swift.Bool, forSegmentAt: Swift.Int): void;
    /**
     * Returns whether the indicated segment is enabled.
     * @paramLabel at
     */
    isEnabledForSegment(at: Swift.Int): Swift.Bool;
    /**
     * The index number that identifies the selected segment that the user last touched.
     */
    selectedSegmentIndex: Swift.Int
    /**
     * The color to use for highlighting the currently selected segment.
     */
    selectedSegmentTintColor: UIKit.UIColor
    /**
     * Sets the background image for given state and bar metrics.
     * @paramLabel _
     * @paramLabel for
     * @paramLabel barMetrics
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the background image for a given state and bar metrics.
     * @paramLabel for
     * @paramLabel barMetrics
     */
    backgroundImage(_for: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the divider image to use for a given combination of left and right segment states and bar metrics.
     * @paramLabel _
     * @paramLabel forLeftSegmentState
     * @paramLabel rightSegmentState
     * @paramLabel barMetrics
     */
    setDividerImage(param1: UIKit.UIImage, forLeftSegmentState: UIKit.UIControl.State, rightSegmentState: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the divider image used for a given combination of left and right segment states and bar metrics. 
     * @paramLabel forLeftSegmentState
     * @paramLabel rightSegmentState
     * @paramLabel barMetrics
     */
    dividerImage(forLeftSegmentState: UIKit.UIControl.State, rightSegmentState: UIKit.UIControl.State, barMetrics: UIKit.UIBarMetrics): UIKit.UIImage;
    /**
     * Sets the text attributes of the title for a given control state.
     * @paramLabel _
     * @paramLabel for
     */
    setTitleTextAttributes(param1: , _for: UIKit.UIControl.State): void;
    /**
     * Returns the text attributes of the title for a given control state.
     * @paramLabel for
     */
    titleTextAttributes(_for: UIKit.UIControl.State): ;
    /**
     * Sets the content positioning offset for a given segment and bar metrics.
     * @paramLabel _
     * @paramLabel forSegmentType
     * @paramLabel barMetrics
     */
    setContentPositionAdjustment(param1: UIKit.UIOffset, forSegmentType: UIKit.UISegmentedControl.Segment, barMetrics: UIKit.UIBarMetrics): void;
    /**
     * Returns the positioning offset for a given segment and bar metrics.
     * @paramLabel forSegmentType
     * @paramLabel barMetrics
     */
    contentPositionAdjustment(forSegmentType: UIKit.UISegmentedControl.Segment, barMetrics: UIKit.UIBarMetrics): UIKit.UIOffset;
    /**
     * Creates a segmented control with data from an unarchiver.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Creates a segmented control with data from an unarchiver.
     */
    constructor();
    /**
     * A segment index value indicating that there’s no selected segment.
     */
    static noSegment: Swift.Int
}