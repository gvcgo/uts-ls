import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class PinnedScrollableViews{
    rawValue: Swift.UInt32
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    static sectionHeaders: SwiftUI.PinnedScrollableViews
    static sectionFooters: SwiftUI.PinnedScrollableViews
}