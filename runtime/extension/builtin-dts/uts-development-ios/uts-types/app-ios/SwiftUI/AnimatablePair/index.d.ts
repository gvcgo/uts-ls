import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class AnimatablePair<First, Second>{
    first: First
    second: Second
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<First, Second>(param1: First, param2: Second);
    static zero: SwiftUI.AnimatablePair<First, Second>
    /**
     * @paramLabel by
     */
    scale<First, Second>(by: Swift.Double): void;
    magnitudeSquared: Swift.Double
}