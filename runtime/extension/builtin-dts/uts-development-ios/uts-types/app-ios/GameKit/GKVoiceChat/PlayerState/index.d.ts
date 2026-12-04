export namespace GKVoiceChat{
    /**
     * The state of a player in a voice chat.
     */
    export enum PlayerState{
        connected,
        disconnected,
        speaking,
        silent,
        connecting,
    }
}