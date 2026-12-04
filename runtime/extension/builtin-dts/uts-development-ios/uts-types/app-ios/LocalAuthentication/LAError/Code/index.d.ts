export namespace LAError{
    /**
     * Error codes that the framework returns when policy evaluation fails.
     */
    export enum Code{
        authenticationFailed,
        userCancel,
        userFallback,
        systemCancel,
        passcodeNotSet,
        touchIDNotAvailable,
        touchIDNotEnrolled,
        touchIDLockout,
        appCancel,
        invalidContext,
        notInteractive,
    }
}