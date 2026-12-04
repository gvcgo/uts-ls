import * as CoreTelephony from 'CoreTelephony';

/**
 * A protocol to handle changes to subscriber information.
 */
export interface CTSubscriberDelegate<CTSubscriberDelegate>{
    /**
     * Tells the delegate the subscriber’s token refreshed.
     * @paramLabel _
     */
    subscriberTokenRefreshed<CTSubscriberDelegate>(param1: CoreTelephony.CTSubscriber): void;
}