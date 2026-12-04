/**
 * The PPP-specific status of the network connection.
 */
export enum SCNetworkConnectionPPPStatus{
    disconnected,
    initializing,
    connectingLink,
    dialOnTraffic,
    negotiatingLink,
    authenticating,
    waitingForCallBack,
    negotiatingNetwork,
    connected,
    terminating,
    disconnectingLink,
    holdingLinkOff,
    suspended,
    waitingForRedial,
}