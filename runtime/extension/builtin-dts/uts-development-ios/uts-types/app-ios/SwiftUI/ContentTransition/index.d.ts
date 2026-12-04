import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class ContentTransition{
    static identity: SwiftUI.ContentTransition
    static opacity: SwiftUI.ContentTransition
    static interpolate: SwiftUI.ContentTransition
    /**
     * @paramLabel countsDown
     */
    static numericText(countsDown: Swift.Bool): SwiftUI.ContentTransition;
}