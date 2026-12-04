export * from "./PlayerState"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * A voice channel that allows players to speak with each other in a multiplayer game.
 */
export class GKVoiceChat extends ObjectiveC.NSObject{
    /**
     * Starts communication with other players in a channel.
     */
    start(): void;
    /**
     * Ends communication with other players in a channel.
     */
    stop(): void;
    /**
     * Mutes a player in the chat, including the local player.
     * @paramLabel _
     * @paramLabel muted
     */
    setPlayer(param1: GameKit.GKPlayer, muted: Swift.Bool): void;
    /**
     * A method that handles when a player’s voice chat changes state.
     */
    playerVoiceChatStateDidChangeHandler: (param0: [GameKit.GKPlayer, GameKit.GKVoiceChat.PlayerState])=> void
    /**
     * The name of the voice chat channel.
     */
    name: Swift.String
    /**
     * A Boolean value that indicates whether the channel is sampling the microphone.
     */
    isActive: Swift.Bool
    /**
     * The volume level for the channel.
     */
    volume: Swift.Float
    /**
     * The players connected to the channel.
     */
    players: GameKit.GKPlayer[]
    /**
     * Returns whether voice chat is available on the device.
     */
    static isVoIPAllowed(): Swift.Bool;
    constructor();
    /**
     * Handles when a player in the chat changes state.
     */
    playerStateUpdateHandler: (param0: [Swift.String, GameKit.GKVoiceChat.PlayerState])=> void
    /**
     * An array of strings containing the player identifiers for the players connected to the channel.
     */
    playerIDs: Swift.String[]
    /**
     * Mutes a player in a voice chat.
     * @paramLabel _
     * @paramLabel forPlayer
     */
    setMute(param1: Swift.Bool, forPlayer: Swift.String): void;
}