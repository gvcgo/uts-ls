export * from "./CodableRepresentation"

import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class NavigationPath{
    count: Swift.Int
    isEmpty: Swift.Bool
    codable: SwiftUI.NavigationPath.CodableRepresentation
    constructor();
    /**
     * @paramLabel _
     */
    constructor<S, S.Element>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<S, S.Element>(param1: S);
    /**
     * @paramLabel _
     */
    constructor(param1: SwiftUI.NavigationPath.CodableRepresentation);
    /**
     * @paramLabel _
     */
    append<V>(param1: V): void;
    /**
     * @paramLabel _
     */
    append<V>(param1: V): void;
    /**
     * @paramLabel _
     */
    removeLast(param1: Swift.Int): void;
}