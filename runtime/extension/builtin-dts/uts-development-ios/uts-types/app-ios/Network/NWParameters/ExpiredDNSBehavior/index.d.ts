export namespace NWParameters{
    /**
     * Options for configuring how expired DNS answers should be used.
     */
    export enum ExpiredDNSBehavior{
        systemDefault,
        allow,
        prohibit,
    }
}