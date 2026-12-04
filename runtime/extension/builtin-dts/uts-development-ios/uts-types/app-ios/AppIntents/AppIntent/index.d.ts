import * as Self from 'Self';
import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export interface AppIntent<AppIntent, Self.PerformResult, Self.SummaryContent> extends Sendable, PersistentlyIdentifiable{
    perform<AppIntent>(): Self.PerformResult;
    constructor<AppIntent>();
    donate<AppIntent>(): AppIntents.IntentDonationIdentifier;
    donate<AppIntent>(): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel result
     */
    donate<AppIntent>(result: some): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel result
     */
    donate<AppIntent>(result: some): AppIntents.IntentDonationIdentifier;
    /**
     * @paramLabel donate
     */
    callAsFunction<AppIntent, Self.PerformResult>(donate: Swift.Bool): Self.PerformResult.Value;
    /**
     * @paramLabel donate
     */
    callAsFunction<AppIntent>(donate: Swift.Bool): void;
    /**
     * @paramLabel result
     * @paramLabel confirmationActionName
     * @paramLabel showPrompt
     */
    requestConfirmation<AppIntent, Result>(result: Result, confirmationActionName: AppIntents.ConfirmationActionName, showPrompt: Swift.Bool): void;
    requestConfirmation<AppIntent>(): void;
    /**
     * @paramLabel output
     * @paramLabel confirmationActionName
     * @paramLabel showPrompt
     */
    requestConfirmation<AppIntent, Result>(output: Result, confirmationActionName: AppIntents.ConfirmationActionName, showPrompt: Swift.Bool): void;
    systemContext: AppIntents.IntentSystemContext
}

export namespace AppIntent{
    export var title: Foundation.LocalizedStringResource
    export var openAppWhenRun: Swift.Bool
    export var authenticationPolicy: AppIntents.IntentAuthenticationPolicy
    export var parameterSummary: Self.SummaryContent
    export var description: AppIntents.IntentDescription
    export var openAppWhenRun: Swift.Bool
    export var authenticationPolicy: AppIntents.IntentAuthenticationPolicy
    export var description: AppIntents.IntentDescription
    export var persistentIdentifier: Swift.String
    export var parameterSummary: some
}