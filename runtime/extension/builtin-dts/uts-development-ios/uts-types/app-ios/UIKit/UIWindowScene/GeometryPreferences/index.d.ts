export * from "./Mac"
export * from "./iOS"

import * as ObjectiveC from 'ObjectiveC';

export namespace UIWindowScene{
    /**
     * An abstract superclass for representing window scene geometry preferences.
     */
    export class GeometryPreferences extends ObjectiveC.NSObject{
    }
}