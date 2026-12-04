import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Swift from 'Swift';

/**
 * A password-based authentication operation.
 */
export class TKTokenPasswordAuthOperation extends CryptoTokenKit.TKTokenAuthOperation{
    /**
     * The password to be filled in when the 
 is called.
     */
    password: Swift.String
    constructor();
}