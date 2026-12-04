import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as GameKit from 'GameKit';

/**
 * An object containing the text and artwork used to present an achievement to a player.
 */
export class GKAchievementDescription extends ObjectiveC.NSObject{
    /**
     * Downloads the localized descriptions of achievements from Game Center.
     * @paramLabel completionHandler
     */
    static loadAchievementDescriptions(completionHandler: (param0: [GameKit.GKAchievementDescription[], Error])=> void): void;
    /**
     * Downloads the localized descriptions of achievements from Game Center.
     */
    static loadAchievementDescriptions(): GameKit.GKAchievementDescription[];
    /**
     * The string you enter in App Store Connect that uniquely identifies the achievement.
     */
    identifier: Swift.String
    /**
     * The identifier for the group that the achievement description is part of.
     */
    groupIdentifier: Swift.String
    /**
     * A localized title for the achievement.
     */
    title: Swift.String
    /**
     * A localized description of the achievement that you display when the player completes the achievement.
     */
    achievedDescription: Swift.String
    /**
     * A localized description of the achievement that you display when the player hasn’t completed the achievement.
     */
    unachievedDescription: Swift.String
    /**
     * The number of points that the player earns when completing the achievement.
     */
    maximumPoints: Swift.Int
    /**
     * A Boolean value that states whether the achievement is initially visible to players.
     */
    isHidden: Swift.Bool
    /**
     * A Boolean value that states whether the player can earn the achievement multiple times.
     */
    isReplayable: Swift.Bool
    constructor();
    /**
     * Loads the image to display when the player completes the achievement.
     * @paramLabel completionHandler
     */
    loadImage(completionHandler: (param0: [UIKit.UIImage, Error])=> void): void;
    /**
     * Loads the image to display when the player completes the achievement.
     */
    loadImage(): UIKit.UIImage;
    /**
     * A common image that you can display when the player hasn’t completed the achievement.
     */
    static incompleteAchievementImage(): UIKit.UIImage;
    /**
     * A placeholder image that you can display when the player completes the achievement.
     */
    static placeholderCompletedAchievementImage(): UIKit.UIImage;
}