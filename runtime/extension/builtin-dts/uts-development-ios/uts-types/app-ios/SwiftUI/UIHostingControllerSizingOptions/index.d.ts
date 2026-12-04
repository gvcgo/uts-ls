import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class UIHostingControllerSizingOptions{
    rawValue: Swift.Int
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    static preferredContentSize: SwiftUI.UIHostingControllerSizingOptions
    static intrinsicContentSize: SwiftUI.UIHostingControllerSizingOptions
}