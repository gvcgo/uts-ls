import * as CoreFoundation from 'CoreFoundation';
import * as Security from 'Security';

/**
 * The dictionary keys used to specify Diffie-Hellman key exchange parameters.
 */
export class SecKeyKeyExchangeParameter{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: CoreFoundation.CFString);
    rawValue: CoreFoundation.CFString
    static requestedSize: Security.SecKeyKeyExchangeParameter
    static sharedInfo: Security.SecKeyKeyExchangeParameter
}