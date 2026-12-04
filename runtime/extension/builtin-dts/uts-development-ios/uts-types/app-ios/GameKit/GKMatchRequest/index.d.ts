import * as ObjectiveC from 'ObjectiveC';
import * as GameKit from 'GameKit';
import * as Swift from 'Swift';

/**
 * An object that encapsulates the parameters to create a real-time or turn-based match.
 */
export class GKMatchRequest extends ObjectiveC.NSObject{
    /**
     * The minimum number of players that can join the match.
     */
    minPlayers: Swift.Int
    /**
     * The maximum number of players that can join the match.
     */
    maxPlayers: Swift.Int
    /**
     * A number identifying a subset of players invited to join a match.
     */
    playerGroup: Swift.Int
    /**
     * A mask that specifies the role that the local player would like to play in the game.
     */
    playerAttributes: Swift.UInt32
    /**
     * The players to invite to the match.
     */
    recipients: GameKit.GKPlayer[]
    /**
     * The message sent to other players when the local player invites them to join a match.
     */
    inviteMessage: Swift.String
    /**
     * The default number of players for the match.
     */
    defaultNumberOfPlayers: Swift.Int
    /**
     * A Boolean value that determines whether a multiplayer game uses automatch to find players or the local player invites players.
     */
    restrictToAutomatch: Swift.Bool
    /**
     * A method that handles when a player responds to an invitation to join a match.
     */
    recipientResponseHandler: (param0: [GameKit.GKPlayer, GameKit.GKInviteRecipientResponse])=> void
    /**
     * Handles when a player responds to an invitation.
     */
    inviteeResponseHandler: (param0: [Swift.String, GameKit.GKInviteRecipientResponse])=> void
    /**
     * Returns the maximum number of players allowed in the match request for a given match type.
     * @paramLabel of
     */
    static maxPlayersAllowedForMatch(of: GameKit.GKMatchType): Swift.Int;
    /**
     * A list of player identifiers for players to invite to the match.
     */
    playersToInvite: Swift.String[]
    constructor();
}