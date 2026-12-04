import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFNumberFormatterOptionFlags{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static parseIntegersOnly: CoreFoundation.CFNumberFormatterOptionFlags
}