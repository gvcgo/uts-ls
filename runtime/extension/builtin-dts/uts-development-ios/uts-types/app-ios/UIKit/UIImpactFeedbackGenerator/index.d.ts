export * from "./FeedbackStyle"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';

/**
 * A concrete feedback generator subclass that creates haptics to simulate physical impacts.
 */
export class UIImpactFeedbackGenerator extends UIKit.UIFeedbackGenerator{
    /**
     * Returns a newly initialized feedback generator.
     * @paramLabel style
     */
    constructor(style: UIKit.UIImpactFeedbackGenerator.FeedbackStyle);
    /**
     * Triggers impact feedback with a specific intensity.
     */
    impactOccurred(): void;
    /**
     * Triggers impact feedback with a specific intensity.
     * @paramLabel intensity
     */
    impactOccurred(intensity: CoreGraphics.CGFloat): void;
    /**
     * Returns a newly initialized feedback generator.
     */
    constructor();
}