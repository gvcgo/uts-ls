import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export namespace AxisTick{
    export class Length{
        static automatic: Charts.AxisTick.Length
        static label: Charts.AxisTick.Length
        /**
         * @paramLabel extendPastBy
         */
        static label(extendPastBy: CoreGraphics.CGFloat): Charts.AxisTick.Length;
        static longestLabel: Charts.AxisTick.Length
        /**
         * @paramLabel extendPastBy
         */
        static longestLabel(extendPastBy: CoreGraphics.CGFloat): Charts.AxisTick.Length;
        description: Swift.String
    }
}