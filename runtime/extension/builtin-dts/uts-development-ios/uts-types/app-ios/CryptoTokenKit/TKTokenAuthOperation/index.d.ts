import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';

/**
 * An authentication operation for a cryptographic token.
 */
export class TKTokenAuthOperation extends ObjectiveC.NSObject{
    /**
     * Finishes the authentication operation.
     */
    finish(): void;
    constructor();
}