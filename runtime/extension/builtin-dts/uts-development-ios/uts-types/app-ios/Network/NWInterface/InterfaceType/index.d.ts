export namespace NWInterface{
    /**
     * Types of network interfaces, based on their link layer media types.
     */
    export enum InterfaceType{
        other,
        wifi,
        cellular,
        wiredEthernet,
        loopback,
    }
}