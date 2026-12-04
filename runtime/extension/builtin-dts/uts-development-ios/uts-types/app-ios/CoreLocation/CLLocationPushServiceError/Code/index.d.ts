export namespace CLLocationPushServiceError{
    /**
     * Error codes the location manager returns if starting to monitor for location push notifications fails.
     */
    export enum Code{
        unknown,
        missingPushExtension,
        missingPushServerEnvironment,
        missingEntitlement,
    }
}