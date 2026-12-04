import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFPropertyListMutabilityOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static mutableContainers: CoreFoundation.CFPropertyListMutabilityOptions
    static mutableContainersAndLeaves: CoreFoundation.CFPropertyListMutabilityOptions
}