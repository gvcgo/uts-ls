import * as ObjectiveC from 'ObjectiveC';
import * as CryptoTokenKit from 'CryptoTokenKit';
import * as Swift from 'Swift';

export namespace TKTokenDriver{
    /**
     * A configuration for one class of token.
     */
    export class Configuration extends ObjectiveC.NSObject{
        /**
         * A dictionary of token class configurations which the class identifier of the token driver keys.
         */
        static driverConfigurations: 
        /**
         * The class identifier of the token driver.
         */
        classID: Swift.String
        /**
         * A dictionary of all currently configured tokens for this token class, which the token instance identifier keys.
         */
        tokenConfigurations: 
        /**
         * Creates a configuration object for a token with the token instance identifier you specify.
         * @paramLabel for
         */
        addTokenConfiguration(_for: Swift.String): CryptoTokenKit.TKToken.Configuration;
        /**
         * Removes a configuration for a token with the token instance identifier you specify.
         * @paramLabel for
         */
        removeTokenConfiguration(_for: Swift.String): void;
    }
}