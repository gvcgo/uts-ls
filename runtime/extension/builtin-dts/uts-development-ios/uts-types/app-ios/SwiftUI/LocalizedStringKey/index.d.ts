export * from "./StringInterpolation"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * The key used to look up an entry in a strings file or strings dictionary
 
file.
 */
export class LocalizedStringKey{
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel stringLiteral
     */
    constructor(stringLiteral: Swift.String);
    /**
     * Creates an instance initialized to the given value.
     * @paramLabel stringInterpolation
     */
    constructor(stringInterpolation: SwiftUI.LocalizedStringKey.StringInterpolation);
}