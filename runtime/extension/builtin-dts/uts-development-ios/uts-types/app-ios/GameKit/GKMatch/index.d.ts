export * from "./SendDataMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * A peer-to-peer network between a group of players that sign into Game Center.
 */
export class GKMatch extends ObjectiveC.NSObject{
    /**
     * The players that join the match.
     */
    players: GameKit.GKPlayer[]
    /**
     * The delegate that handles communication between players in a match.
     */
    delegate: GameKit.GKMatchDelegate
    /**
     * The remaining number of players invited but not yet connected to the match.
     */
    expectedPlayerCount: Swift.Int
    /**
     * Transmits data to a list of connected players. 
     * @paramLabel _
     * @paramLabel to
     * @paramLabel dataMode
     */
    send(param1: Foundation.Data, to: GameKit.GKPlayer[], dataMode: GameKit.GKMatch.SendDataMode): void;
    /**
     * Transmits data to all players connected to the match.
     * @paramLabel toAllPlayers
     * @paramLabel with
     */
    sendData(toAllPlayers: Foundation.Data, _with: GameKit.GKMatch.SendDataMode): void;
    /**
     * Disconnects the local player from the match.
     */
    disconnect(): void;
    /**
     * Joins the local player to a voice channel.
     * @paramLabel withName
     */
    voiceChat(withName: Swift.String): GameKit.GKVoiceChat;
    /**
     * Determines the best player in the game to act as the server for a client-server topology.
     * @paramLabel completionHandler
     */
    chooseBestHostingPlayer(completionHandler: (param0: (GameKit.GKPlayer))=> void): void;
    /**
     * Determines the best player in the game to act as the server for a client-server topology.
     */
    chooseBestHostingPlayer(): GameKit.GKPlayer;
    /**
     * Creates a new match with the players from an existing match.
     * @paramLabel completionHandler
     */
    rematch(completionHandler: (param0: [GameKit.GKMatch, Error])=> void): void;
    /**
     * Creates a new match with the players from an existing match.
     */
    rematch(): GameKit.GKMatch;
    constructor();
    /**
     * Determines the best player in the game to act as the server for a client-server match.
     * @paramLabel completionHandler
     */
    chooseBestHostPlayer(completionHandler: (param0: (Swift.String))=> void): void;
    /**
     * Transmits data to a list of connected players. 
     * @paramLabel _
     * @paramLabel toPlayers
     * @paramLabel with
     */
    send(param1: Foundation.Data, toPlayers: Swift.String[], _with: GameKit.GKMatch.SendDataMode): void;
    /**
     * The player identifiers for remote players in the match.
     */
    playerIDs: Swift.String[]
}