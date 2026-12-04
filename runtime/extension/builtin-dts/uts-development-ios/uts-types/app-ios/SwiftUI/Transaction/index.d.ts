import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class Transaction{
    constructor();
    /**
     * @paramLabel animation
     */
    constructor(animation: SwiftUI.Animation);
    animation: SwiftUI.Animation
    disablesAnimations: Swift.Bool
    isContinuous: Swift.Bool
}