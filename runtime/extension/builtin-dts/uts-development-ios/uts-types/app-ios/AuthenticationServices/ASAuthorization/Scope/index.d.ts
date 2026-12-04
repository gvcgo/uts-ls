import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

export namespace ASAuthorization{
    /**
     * The kinds of contact information that can be requested from the user.
     */
    export class Scope{
        /**
         * Creates a scope from the given string.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a scope from the given string.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A scope that includes the user’s full name.
         */
        static fullName: AuthenticationServices.ASAuthorization.Scope
        /**
         * A scope that includes the user’s email address.
         */
        static email: AuthenticationServices.ASAuthorization.Scope
    }
}