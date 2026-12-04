import * as Swift from 'Swift';
import * as MetalKit from 'MetalKit';

/**
 * Constants used to declare Model Errors.
 */
export class MTKModelError{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The error domain used by MetalKit when returning mesh initialization errors.
     */
    static domain: MetalKit.MTKModelError
    /**
     * The key used to retrieve an error string from an error object’s 
 dictionary.
     */
    static key: MetalKit.MTKModelError
}