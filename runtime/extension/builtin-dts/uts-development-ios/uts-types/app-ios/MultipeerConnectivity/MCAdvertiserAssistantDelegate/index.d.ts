import * as MultipeerConnectivity from 'MultipeerConnectivity';

/**
 * The 
 protocol describes the methods that the delegate object for an 
 instance can implement to handle advertising-related events.
 */
export interface MCAdvertiserAssistantDelegate<MCAdvertiserAssistantDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     */
    advertiserAssistantWillPresentInvitation<MCAdvertiserAssistantDelegate>(param1: MultipeerConnectivity.MCAdvertiserAssistant): void;
    /**
     * Indicates that the advertiser assistant finished showing the invitation to the user.
     * @paramLabel _
     */
    advertiserAssistantDidDismissInvitation<MCAdvertiserAssistantDelegate>(param1: MultipeerConnectivity.MCAdvertiserAssistant): void;
}