import * as PassKit from 'PassKit';

/**
 * A type that describes the structure and behavior of an identity document.
 */
export interface PKIdentityDocumentDescriptor<PKIdentityDocumentDescriptor> extends NSObjectProtocol{
    /**
     * A list of identity elements to request.
     */
    elements: PassKit.PKIdentityElement[]
    /**
     * Gets the intent to store for an identity element you specify.
     * @paramLabel element
     */
    intentToStore<PKIdentityDocumentDescriptor>(element: PassKit.PKIdentityElement): PassKit.PKIdentityIntentToStore;
    /**
     * Adds a list of identity element and defines the way an app, or it’s server, stores the elements.
     * @paramLabel _
     * @paramLabel intentToStore
     */
    addElements<PKIdentityDocumentDescriptor>(param1: PassKit.PKIdentityElement[], intentToStore: PassKit.PKIdentityIntentToStore): void;
}