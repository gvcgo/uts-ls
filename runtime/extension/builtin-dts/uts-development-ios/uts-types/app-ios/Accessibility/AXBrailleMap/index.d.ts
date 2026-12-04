import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class AXBrailleMap extends ObjectiveC.NSObject{
    dimensions: CoreFoundation.CGSize
    /**
     * @paramLabel _
     * @paramLabel at
     */
    setHeight(param1: Swift.Float, at: CoreFoundation.CGPoint): void;
    /**
     * @paramLabel at
     */
    height(at: CoreFoundation.CGPoint): Swift.Float;
    /**
     * @paramLabel _
     */
    present(param1: CoreGraphics.CGImage): void;
}