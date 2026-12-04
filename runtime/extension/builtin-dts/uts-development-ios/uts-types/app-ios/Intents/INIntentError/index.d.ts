export * from "./Code"

import * as Swift from 'Swift';
import * as Intents from 'Intents';
import * as Foundation from 'Foundation';

export class INIntentError{
    _nsError: Foundation.NSError
    /**
     * @paramLabel _nsError
     */
    constructor(_nsError: Foundation.NSError);
    static errorDomain: Swift.String
    static interactionOperationNotSupported: Intents.INIntentError.Code
    static donatingInteraction: Intents.INIntentError.Code
    static deletingAllInteractions: Intents.INIntentError.Code
    static deletingInteractionWithIdentifiers: Intents.INIntentError.Code
    static deletingInteractionWithGroupIdentifier: Intents.INIntentError.Code
    static intentSupportedByMultipleExtension: Intents.INIntentError.Code
    static restrictedIntentsNotSupportedByExtension: Intents.INIntentError.Code
    static noHandlerProvidedForIntent: Intents.INIntentError.Code
    static invalidIntentName: Intents.INIntentError.Code
    static noAppAvailable: Intents.INIntentError.Code
    static requestTimedOut: Intents.INIntentError.Code
    static missingInformation: Intents.INIntentError.Code
    static invalidUserVocabularyFileLocation: Intents.INIntentError.Code
    static extensionLaunchingTimeout: Intents.INIntentError.Code
    static extensionBringUpFailed: Intents.INIntentError.Code
    static imageGeneric: Intents.INIntentError.Code
    static imageNoServiceAvailable: Intents.INIntentError.Code
    static imageStorageFailed: Intents.INIntentError.Code
    static imageLoadingFailed: Intents.INIntentError.Code
    static imageRetrievalFailed: Intents.INIntentError.Code
    static imageProxyLoop: Intents.INIntentError.Code
    static imageProxyInvalid: Intents.INIntentError.Code
    static imageProxyTimeout: Intents.INIntentError.Code
    static imageServiceFailure: Intents.INIntentError.Code
    static imageScalingFailed: Intents.INIntentError.Code
    static permissionDenied: Intents.INIntentError.Code
    static voiceShortcutCreationFailed: Intents.INIntentError.Code
    static voiceShortcutGetFailed: Intents.INIntentError.Code
    static voiceShortcutDeleteFailed: Intents.INIntentError.Code
    static encodingGeneric: Intents.INIntentError.Code
    static encodingFailed: Intents.INIntentError.Code
    static decodingGeneric: Intents.INIntentError.Code
}