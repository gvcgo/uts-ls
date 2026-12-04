export namespace URLSession{
    /**
     * Constants passed by session or task delegates to the provided continuation block in response to an authentication challenge.
     */
    export enum AuthChallengeDisposition{
        useCredential,
        performDefaultHandling,
        cancelAuthenticationChallenge,
        rejectProtectionSpace,
    }
}