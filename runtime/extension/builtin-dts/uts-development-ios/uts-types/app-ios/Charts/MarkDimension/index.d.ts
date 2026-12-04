import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export class MarkDimension{
    static automatic: Charts.MarkDimension
    /**
     * @paramLabel _
     */
    static ratio(param1: CoreGraphics.CGFloat): Charts.MarkDimension;
    /**
     * @paramLabel _
     */
    static inset(param1: CoreGraphics.CGFloat): Charts.MarkDimension;
    /**
     * @paramLabel _
     */
    static fixed(param1: CoreGraphics.CGFloat): Charts.MarkDimension;
    /**
     * @paramLabel floatLiteral
     */
    constructor(floatLiteral: Swift.Double);
    /**
     * @paramLabel integerLiteral
     */
    constructor(integerLiteral: Swift.Int);
    description: Swift.String
}