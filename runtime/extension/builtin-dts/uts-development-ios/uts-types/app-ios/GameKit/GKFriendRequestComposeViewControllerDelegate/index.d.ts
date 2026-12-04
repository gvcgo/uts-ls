import * as GameKit from 'GameKit';

/**
 * The 
 protocol is implemented by delegates of the 
 class. The delegate is called when the player dismisses the friend request.
 */
export interface GKFriendRequestComposeViewControllerDelegate<GKFriendRequestComposeViewControllerDelegate>{
    /**
     * Called when the player dismisses the request.
     * @paramLabel _
     */
    friendRequestComposeViewControllerDidFinish<GKFriendRequestComposeViewControllerDelegate>(param1: GameKit.GKFriendRequestComposeViewController): void;
}