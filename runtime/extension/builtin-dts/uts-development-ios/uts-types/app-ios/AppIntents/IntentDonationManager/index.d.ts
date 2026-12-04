import * as AppIntents from 'AppIntents';

export class IntentDonationManager{
    static shared: AppIntents.IntentDonationManager
    /**
     * @paramLabel intent
     */
    donate(intent: some): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel intent
     * @paramLabel result
     */
    donate(intent: some, result: some): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel intent
     */
    donate(intent: some): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel intent
     * @paramLabel result
     */
    donate(intent: some, result: some): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel matching
     */
    deleteDonations(matching: AppIntents.IntentDonationMatchingPredicate): AppIntents.IntentDonationIdentifier[];
}