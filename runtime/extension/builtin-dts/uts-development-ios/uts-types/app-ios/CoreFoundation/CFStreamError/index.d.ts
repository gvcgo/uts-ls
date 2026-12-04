import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';

export class CFStreamError{
    constructor();
    /**
     * @paramLabel domain
     * @paramLabel error
     */
    constructor(domain: Swift.Int, error: Swift.Int32);
}