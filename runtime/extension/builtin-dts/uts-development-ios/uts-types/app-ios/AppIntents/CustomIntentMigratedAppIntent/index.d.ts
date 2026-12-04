import * as Swift from 'Swift';

export interface CustomIntentMigratedAppIntent<CustomIntentMigratedAppIntent> extends AppIntent, Sendable, PersistentlyIdentifiable{
}

export namespace CustomIntentMigratedAppIntent{
    export var intentClassName: Swift.String
    export var persistentIdentifier: Swift.String
}