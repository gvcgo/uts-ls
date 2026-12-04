import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 is a convenience class that handles advertising, presents incoming invitations to the user, and handles users’ responses. Use this class to provide a user interface for handling invitations when your app does not require programmatic control over the invitation process.
 */
export class MCAdvertiserAssistant extends ObjectiveC.NSObject{
    /**
     * Initializes an advertiser assistant object.
     * @paramLabel serviceType
     * @paramLabel discoveryInfo
     * @paramLabel session
     */
    constructor(serviceType: Swift.String, discoveryInfo: , session: MultipeerConnectivity.MCSession);
    /**
     * Begins advertising the service provided by a local peer and starts the assistant.
     */
    start(): void;
    /**
     * Stops advertising the service provided by a local peer and stops the assistant.
     */
    stop(): void;
    /**
     * The delegate object that handles advertising-assistant-related events.
     */
    delegate: MultipeerConnectivity.MCAdvertiserAssistantDelegate
    /**
     * The session into which new peers are added after accepting an invitation.
     */
    session: MultipeerConnectivity.MCSession
    /**
     * The 
 dictionary that was passed when this object was initialized.
     */
    discoveryInfo: 
    /**
     * The service type that your app is advertising.
     */
    serviceType: Swift.String
    /**
     * Initializes an advertiser assistant object.
     */
    constructor();
}