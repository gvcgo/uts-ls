export namespace SRError{
    /**
     * The kinds of problems that stop a recording or a fetch.
     */
    export enum Code{
        invalidEntitlement,
        noAuthorization,
        dataInaccessible,
        fetchRequestInvalid,
        promptDeclined,
    }
}