import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

/**
 * A style for rasterizing vector shapes.
 */
export class FillStyle{
    /**
     * A Boolean value that indicates whether to use the even-odd rule when
 
rendering a shape.
     */
    isEOFilled: Swift.Bool
    /**
     * A Boolean value that indicates whether to apply antialiasing to the
 
edges of a shape.
     */
    isAntialiased: Swift.Bool
    /**
     * Creates a new fill style with the specified settings.
     * @paramLabel eoFill
     * @paramLabel antialiased
     */
    constructor(eoFill: Swift.Bool, antialiased: Swift.Bool);
}