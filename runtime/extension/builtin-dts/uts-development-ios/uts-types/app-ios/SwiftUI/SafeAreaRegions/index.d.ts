import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class SafeAreaRegions{
    rawValue: Swift.UInt
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    static container: SwiftUI.SafeAreaRegions
    static keyboard: SwiftUI.SafeAreaRegions
    static all: SwiftUI.SafeAreaRegions
}