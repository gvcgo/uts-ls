import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class Angle{
    radians: Swift.Double
    degrees: Swift.Double
    constructor();
    /**
     * @paramLabel radians
     */
    constructor(radians: Swift.Double);
    /**
     * @paramLabel degrees
     */
    constructor(degrees: Swift.Double);
    /**
     * @paramLabel _
     */
    static radians(param1: Swift.Double): SwiftUI.Angle;
    /**
     * @paramLabel _
     */
    static degrees(param1: Swift.Double): SwiftUI.Angle;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    animatableData: Swift.Double
    static zero: SwiftUI.Angle
}