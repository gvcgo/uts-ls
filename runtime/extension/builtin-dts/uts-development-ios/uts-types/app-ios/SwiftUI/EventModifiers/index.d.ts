import * as SwiftUI from 'SwiftUI';
import * as Swift from 'Swift';

export class EventModifiers{
    rawValue: Swift.Int
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.Int);
    static capsLock: SwiftUI.EventModifiers
    static shift: SwiftUI.EventModifiers
    static control: SwiftUI.EventModifiers
    static option: SwiftUI.EventModifiers
    static command: SwiftUI.EventModifiers
    static numericPad: SwiftUI.EventModifiers
    static function: SwiftUI.EventModifiers
    static all: SwiftUI.EventModifiers
}