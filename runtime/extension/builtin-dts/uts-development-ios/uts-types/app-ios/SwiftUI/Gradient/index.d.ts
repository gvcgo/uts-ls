export * from "./ColorSpace"
export * from "./Stop"

import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A color gradient represented as an array of color stops, each having a
 
parametric location value.
 */
export class Gradient{
    /**
     * The array of color stops.
     */
    stops: SwiftUI.Gradient.Stop[]
    /**
     * Creates a gradient from an array of color stops.
     * @paramLabel stops
     */
    constructor(stops: SwiftUI.Gradient.Stop[]);
    /**
     * Creates a gradient from an array of color stops.
     * @paramLabel colors
     */
    constructor(colors: SwiftUI.Color[]);
    /**
     * Returns a version of the gradient that will use a specified
 
color space for interpolating between its colors.
     * @paramLabel _
     */
    colorSpace(param1: SwiftUI.Gradient.ColorSpace): SwiftUI.AnyGradient;
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
}