import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFStreamEventType{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static openCompleted: CoreFoundation.CFStreamEventType
    static hasBytesAvailable: CoreFoundation.CFStreamEventType
    static canAcceptBytes: CoreFoundation.CFStreamEventType
    static errorOccurred: CoreFoundation.CFStreamEventType
    static endEncountered: CoreFoundation.CFStreamEventType
}