import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CGAffineTransformComponents{
    constructor();
    /**
     * @paramLabel scale
     * @paramLabel horizontalShear
     * @paramLabel rotation
     * @paramLabel translation
     */
    constructor(scale: CoreFoundation.CGSize, horizontalShear: Swift.Double, rotation: Swift.Double, translation: CoreFoundation.CGVector);
}