import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

export namespace ASAuthorizationController{
    export class RequestOptions{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.UInt);
        rawValue: Swift.UInt
        static preferImmediatelyAvailableCredentials: AuthenticationServices.ASAuthorizationController.RequestOptions
    }
}