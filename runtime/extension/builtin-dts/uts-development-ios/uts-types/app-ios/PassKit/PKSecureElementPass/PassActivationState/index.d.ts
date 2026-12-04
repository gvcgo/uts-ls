export namespace PKSecureElementPass{
    /**
     * The activation states of a Secure Element pass.
     */
    export enum PassActivationState{
        activated,
        requiresActivation,
        activating,
        suspended,
        deactivated,
    }
}