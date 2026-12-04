export namespace ASAuthorizationAppleIDProvider{
    /**
     * Possible values for the credential state of a user.
     */
    export enum CredentialState{
        revoked,
        authorized,
        notFound,
        transferred,
    }
}