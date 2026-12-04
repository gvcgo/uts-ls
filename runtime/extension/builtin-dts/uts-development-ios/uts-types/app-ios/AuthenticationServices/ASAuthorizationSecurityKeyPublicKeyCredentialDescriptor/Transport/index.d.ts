import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

export namespace ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor{
    /**
     * A structure that defines the security key credential transport type.
     */
    export class Transport{
        /**
         * Creates the object with a preference.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates the object with a preference.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * The USB transport type.
         */
        static usb: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Transport
        /**
         * The Near Field Communication transport type.
         */
        static nfc: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Transport
        /**
         * The Bluetooth transport type.
         */
        static bluetooth: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Transport
        /**
         * An array of currently supported transport types. 
         */
        static allSupported: AuthenticationServices.ASAuthorizationSecurityKeyPublicKeyCredentialDescriptor.Transport[]
    }
}