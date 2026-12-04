import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Charts from 'Charts';

export class AxisValueLabelCollisionResolution{
    static automatic: Charts.AxisValueLabelCollisionResolution
    static greedy: Charts.AxisValueLabelCollisionResolution
    /**
     * @paramLabel priority
     * @paramLabel minimumSpacing
     */
    static greedy(priority: Swift.Double, minimumSpacing: CoreGraphics.CGFloat): Charts.AxisValueLabelCollisionResolution;
    static truncate: Charts.AxisValueLabelCollisionResolution
    static disabled: Charts.AxisValueLabelCollisionResolution
    description: Swift.String
}