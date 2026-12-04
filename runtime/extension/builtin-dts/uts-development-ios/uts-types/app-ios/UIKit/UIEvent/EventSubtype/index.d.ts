export namespace UIEvent{
    /**
     * Constants that specify the subtype of the event in relation to its general type.
     */
    export enum EventSubtype{
        none,
        motionShake,
        remoteControlPlay,
        remoteControlPause,
        remoteControlStop,
        remoteControlTogglePlayPause,
        remoteControlNextTrack,
        remoteControlPreviousTrack,
        remoteControlBeginSeekingBackward,
        remoteControlEndSeekingBackward,
        remoteControlBeginSeekingForward,
        remoteControlEndSeekingForward,
    }
}