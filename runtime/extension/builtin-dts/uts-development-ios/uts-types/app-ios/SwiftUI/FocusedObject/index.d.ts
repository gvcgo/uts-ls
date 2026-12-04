export * from "./Wrapper"

import * as Combine from 'Combine';
import * as SwiftUI from 'SwiftUI';

export class FocusedObject<ObjectType>{
    wrappedValue: ObjectType
    projectedValue: SwiftUI.FocusedObject
    constructor<ObjectType>();
}