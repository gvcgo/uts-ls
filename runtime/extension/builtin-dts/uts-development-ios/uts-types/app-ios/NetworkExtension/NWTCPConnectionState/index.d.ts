/**
 * Defined connection states. New types may be defined in the future.
 */
export enum NWTCPConnectionState{
    invalid,
    connecting,
    waiting,
    connected,
    disconnected,
    cancelled,
}