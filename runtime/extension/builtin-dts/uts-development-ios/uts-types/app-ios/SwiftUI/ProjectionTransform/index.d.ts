import * as Swift from 'Swift';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';
import * as SwiftUI from 'SwiftUI';
import * as CoreGraphics from 'CoreGraphics';

export class ProjectionTransform{
    m11: CoreGraphics.CGFloat
    m12: CoreGraphics.CGFloat
    m13: CoreGraphics.CGFloat
    m21: CoreGraphics.CGFloat
    m22: CoreGraphics.CGFloat
    m23: CoreGraphics.CGFloat
    m31: CoreGraphics.CGFloat
    m32: CoreGraphics.CGFloat
    m33: CoreGraphics.CGFloat
    constructor();
    /**
     * @paramLabel _
     */
    constructor(param1: CoreFoundation.CGAffineTransform);
    /**
     * @paramLabel _
     */
    constructor(param1: QuartzCore.CATransform3D);
    isIdentity: Swift.Bool
    isAffine: Swift.Bool
    invert(): Swift.Bool;
    inverted(): SwiftUI.ProjectionTransform;
    /**
     * @paramLabel _
     */
    concatenating(param1: SwiftUI.ProjectionTransform): SwiftUI.ProjectionTransform;
}