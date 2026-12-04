export namespace URLSession{
    /**
     * Constants indicating how a data or upload session should proceed after receiving the initial headers.
     */
    export enum ResponseDisposition{
        cancel,
        allow,
        becomeDownload,
        becomeStream,
    }
}