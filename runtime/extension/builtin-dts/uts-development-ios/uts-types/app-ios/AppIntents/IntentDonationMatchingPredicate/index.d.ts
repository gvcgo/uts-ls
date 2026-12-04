import * as AppIntents from 'AppIntents';

export class IntentDonationMatchingPredicate{
    /**
     * @paramLabel _
     */
    static donationIdentifier(param1: AppIntents.IntentDonationIdentifier): AppIntents.IntentDonationMatchingPredicate;
    /**
     * @paramLabel _
     */
    static entityIdentifier(param1: AppIntents.EntityIdentifier): AppIntents.IntentDonationMatchingPredicate;
    /**
     * @paramLabel _
     * @paramLabel entityIdentifier
     */
    static intentType(param1: AppIntents.AppIntent.Type, entityIdentifier: AppIntents.EntityIdentifier): AppIntents.IntentDonationMatchingPredicate;
}