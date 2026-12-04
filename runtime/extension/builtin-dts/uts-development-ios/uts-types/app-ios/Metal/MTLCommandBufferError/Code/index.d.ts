export namespace MTLCommandBufferError{
    /**
     * Error codes that indicate why the execution of the command buffer has failed. The 
 property contains the error code.
     */
    export enum Code{
        none,
        internal,
        timeout,
        pageFault,
        blacklisted,
        notPermitted,
        outOfMemory,
        invalidResource,
        memoryless,
        stackOverflow,
    }
}