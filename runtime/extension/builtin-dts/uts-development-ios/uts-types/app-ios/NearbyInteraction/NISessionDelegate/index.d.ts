import * as Foundation from 'Foundation';
import * as NearbyInteraction from 'NearbyInteraction';

/**
 * An object that monitors and reacts to session updates.
 */
export interface NISessionDelegate<NISessionDelegate> extends NSObjectProtocol{
    /**
     * Provides recommended actions the user can take to facilitate the framework's Camera Assistance.
     * @paramLabel _
     * @paramLabel didUpdate
     */
    session<NISessionDelegate>(param1: NearbyInteraction.NISession, didUpdate: NearbyInteraction.NINearbyObject[]): void;
    /**
     * Provides recommended actions the user can take to facilitate the framework's Camera Assistance.
     * @paramLabel _
     * @paramLabel didRemove
     * @paramLabel reason
     */
    session<NISessionDelegate>(param1: NearbyInteraction.NISession, didRemove: NearbyInteraction.NINearbyObject[], reason: NearbyInteraction.NINearbyObject.RemovalReason): void;
    /**
     * Notifies you of a suspended session.
     * @paramLabel _
     */
    sessionWasSuspended<NISessionDelegate>(param1: NearbyInteraction.NISession): void;
    /**
     * Notifies you of the end of a session's suspension.
     * @paramLabel _
     */
    sessionSuspensionEnded<NISessionDelegate>(param1: NearbyInteraction.NISession): void;
    /**
     * Provides recommended actions the user can take to facilitate the framework's Camera Assistance.
     * @paramLabel _
     * @paramLabel didInvalidateWith
     */
    session<NISessionDelegate>(param1: NearbyInteraction.NISession, didInvalidateWith: Error): void;
    /**
     * Provides recommended actions the user can take to facilitate the framework's Camera Assistance.
     * @paramLabel _
     * @paramLabel didGenerateShareableConfigurationData
     * @paramLabel for
     */
    session<NISessionDelegate>(param1: NearbyInteraction.NISession, didGenerateShareableConfigurationData: Foundation.Data, _for: NearbyInteraction.NINearbyObject): void;
    /**
     * Provides recommended actions the user can take to facilitate the framework's Camera Assistance.
     * @paramLabel _
     * @paramLabel didUpdateAlgorithmConvergence
     * @paramLabel for
     */
    session<NISessionDelegate>(param1: NearbyInteraction.NISession, didUpdateAlgorithmConvergence: NearbyInteraction.NIAlgorithmConvergence, _for: NearbyInteraction.NINearbyObject): void;
    /**
     * Notifies the app when a session starts or resumes running
     * @paramLabel _
     */
    sessionDidStartRunning<NISessionDelegate>(param1: NearbyInteraction.NISession): void;
}