import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Self from 'Self';

export interface OpenIntent<OpenIntent, Self.Value> extends SystemIntent, AppIntent, Sendable, PersistentlyIdentifiable{
    target: Self.Value
    perform<OpenIntent>(): some;
}

export namespace OpenIntent{
    export var openAppWhenRun: Swift.Bool
}