export namespace NSCoder{
    /**
     * Policies describing the action the coder should take when encountering decode failures.
     */
    export enum DecodingFailurePolicy{
        raiseException,
        setErrorAndReturn,
    }
}