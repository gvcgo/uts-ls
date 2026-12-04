import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as Charts from 'Charts';

export class InterpolationMethod{
    static linear: Charts.InterpolationMethod
    static cardinal: Charts.InterpolationMethod
    /**
     * @paramLabel tension
     */
    static cardinal(tension: CoreGraphics.CGFloat): Charts.InterpolationMethod;
    static catmullRom: Charts.InterpolationMethod
    /**
     * @paramLabel alpha
     */
    static catmullRom(alpha: CoreGraphics.CGFloat): Charts.InterpolationMethod;
    static monotone: Charts.InterpolationMethod
    static stepStart: Charts.InterpolationMethod
    static stepCenter: Charts.InterpolationMethod
    static stepEnd: Charts.InterpolationMethod
    description: Swift.String
}