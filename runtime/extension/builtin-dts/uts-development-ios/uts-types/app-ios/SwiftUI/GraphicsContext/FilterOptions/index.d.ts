import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export namespace GraphicsContext{
    export class FilterOptions{
        rawValue: Swift.UInt32
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt32);
        static linearColor: SwiftUI.GraphicsContext.FilterOptions
    }
}