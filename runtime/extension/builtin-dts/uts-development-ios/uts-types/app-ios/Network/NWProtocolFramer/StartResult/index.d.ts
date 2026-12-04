export namespace NWProtocolFramer{
    /**
     * Results that you send to indicate the disposition of your protocol after receiving the call to start.
     */
    export enum StartResult{
        ready,
        willMarkReady,
    }
}