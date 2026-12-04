import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class AnyGradient{
    /**
     * @paramLabel _
     */
    constructor(param1: SwiftUI.Gradient);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    /**
     * @paramLabel _
     */
    colorSpace(param1: SwiftUI.Gradient.ColorSpace): SwiftUI.AnyGradient;
}