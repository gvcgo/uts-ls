import * as ObjectiveC from 'ObjectiveC';
import * as MediaSetup from 'MediaSetup';

/**
 * An object that manages the transfer of configuration information between your app, the system, your media service, and HomePod speakers.
 */
export class MSSetupSession extends ObjectiveC.NSObject{
    /**
     * Creates a new session.
     * @paramLabel serviceAccount
     */
    constructor(serviceAccount: MediaSetup.MSServiceAccount);
    /**
     * Initiates the service configuration process and sends the account details of the streaming media service to the user’s HomePod speakers.
     */
    start(): void;
    /**
     * A delegate that provides media setup display information to the system.
     */
    presentationContext: MediaSetup.MSAuthenticationPresentationContext
    /**
     * The streaming media service account for the session to configure.
     */
    account: MediaSetup.MSServiceAccount
}