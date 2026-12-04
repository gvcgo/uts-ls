export * from "./Value"

import * as SwiftUI from 'SwiftUI';

export class ExclusiveGesture<First, Second>{
    first: First
    second: Second
    /**
     * @paramLabel _
     * @paramLabel _
     */
    constructor<First, Second>(param1: First, param2: Second);
}