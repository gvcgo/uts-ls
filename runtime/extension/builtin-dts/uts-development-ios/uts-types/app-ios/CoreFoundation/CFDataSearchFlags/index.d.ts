import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFDataSearchFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static backwards: CoreFoundation.CFDataSearchFlags
    static anchored: CoreFoundation.CFDataSearchFlags
}