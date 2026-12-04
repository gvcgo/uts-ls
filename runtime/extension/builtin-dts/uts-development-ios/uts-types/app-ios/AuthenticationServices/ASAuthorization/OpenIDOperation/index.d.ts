import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

export namespace ASAuthorization{
    /**
     * The kinds of operations that you can perform with OpenID authentication.
     */
    export class OpenIDOperation{
        /**
         * Creates an operation from the given string.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates an operation from the given string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An operation that depends on the particular kind of credential provider.
         */
        static operationImplicit: AuthenticationServices.ASAuthorization.OpenIDOperation
        /**
         * An operation used to authenticate a user.
         */
        static operationLogin: AuthenticationServices.ASAuthorization.OpenIDOperation
        /**
         * An operation that refreshes the logged-in user’s credentials.
         */
        static operationRefresh: AuthenticationServices.ASAuthorization.OpenIDOperation
        /**
         * An operation that ends an authenticated session.
         */
        static operationLogout: AuthenticationServices.ASAuthorization.OpenIDOperation
    }
}