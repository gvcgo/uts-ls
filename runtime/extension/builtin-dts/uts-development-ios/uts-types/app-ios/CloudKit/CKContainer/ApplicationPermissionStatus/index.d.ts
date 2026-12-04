export namespace CKContainer{
    /**
     * Constants that represent the status of a permission.
     */
    export enum ApplicationPermissionStatus{
        initialState,
        couldNotComplete,
        denied,
        granted,
    }
}