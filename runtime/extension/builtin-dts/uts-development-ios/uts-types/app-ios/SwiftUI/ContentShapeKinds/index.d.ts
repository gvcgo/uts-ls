import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class ContentShapeKinds{
    rawValue: Swift.Int
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    static interaction: SwiftUI.ContentShapeKinds
    static dragPreview: SwiftUI.ContentShapeKinds
    static contextMenuPreview: SwiftUI.ContentShapeKinds
    static hoverEffect: SwiftUI.ContentShapeKinds
}