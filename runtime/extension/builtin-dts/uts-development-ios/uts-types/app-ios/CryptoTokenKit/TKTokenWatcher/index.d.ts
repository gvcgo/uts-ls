export * from "./TokenInfo"

import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Swift from 'Swift';

/**
 * An object that tracks the tokens available in the system. 
 */
export class TKTokenWatcher extends ObjectiveC.NSObject{
    /**
     * The token IDs currently available in the system.
     */
    tokenIDs: Swift.String[]
    /**
     * Initializes a token watcher with the specified insertion handler.
     */
    constructor();
    /**
     * Initializes a token watcher with the specified insertion handler.
     * @paramLabel insertionHandler
     */
    constructor(insertionHandler: (param0: (Swift.String))=> void);
    /**
     * Sets an insertion handler closure to be called when a new token is inserted into the system.
     * @paramLabel _
     */
    setInsertionHandler(param1: (param0: (Swift.String))=> void): void;
    /**
     * Adds a removal handler for the specified token ID.
     * @paramLabel _
     * @paramLabel forTokenID
     */
    addRemovalHandler(param1: (param0: (Swift.String))=> void, forTokenID: Swift.String): void;
    /**
     * @paramLabel forTokenID
     */
    tokenInfo(forTokenID: Swift.String): CryptoTokenKit.TKTokenWatcher.TokenInfo;
}