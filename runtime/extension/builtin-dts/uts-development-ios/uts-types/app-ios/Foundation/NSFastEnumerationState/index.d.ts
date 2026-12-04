import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * This defines the structure used as contextual information in the 
 protocol.
 */
export class NSFastEnumerationState{
    constructor();
    /**
     * @paramLabel state
     * @paramLabel itemsPtr
     * @paramLabel mutationsPtr
     * @paramLabel extra
     */
    constructor(state: Swift.UInt, itemsPtr: Swift.AutoreleasingUnsafeMutablePointer, mutationsPtr: Swift.UnsafeMutablePointer<Swift.UInt>, extra: [Swift.UInt, Swift.UInt, Swift.UInt, Swift.UInt, Swift.UInt]);
}