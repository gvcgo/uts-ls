/**
 * Constants indicating the status of a command.
 */
export enum MPRemoteCommandHandlerStatus{
    success,
    noSuchContent,
    noActionableNowPlayingItem,
    deviceNotFound,
    commandFailed,
}