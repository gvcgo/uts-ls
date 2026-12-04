import * as NetworkExtension from 'NetworkExtension';

/**
 * A protocol that defines how an app push manager instance interacts with the framework.
 */
export interface NEAppPushDelegate<NEAppPushDelegate> extends NSObjectProtocol{
    /**
     * A delegate method that the framework invokes when the provider reports an incoming call.
     * @paramLabel _
     * @paramLabel didReceiveIncomingCallWithUserInfo
     */
    appPushManager<NEAppPushDelegate>(param1: NetworkExtension.NEAppPushManager, didReceiveIncomingCallWithUserInfo: ): void;
}