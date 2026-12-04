import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that reflects a value from 
 and
 
invalidates a view on a change in value in that user default.
 */
export class AppStorage<Value>{
    wrappedValue: Value
    projectedValue: SwiftUI.Binding<Value>
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.Bool>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.Int>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.Double>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.String>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Foundation.URL>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Foundation.Data>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel wrappedValue
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value>(wrappedValue: Value, param2: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.Bool?>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.Int?>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.Double?>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Swift.String?>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Foundation.URL?>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = Foundation.Data?>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = R?, R>(param1: Swift.String, store: Foundation.UserDefaults);
    /**
     * Creates a property that can read and write an Optional URL user
 
default.
     * @paramLabel _
     * @paramLabel store
     */
    constructor<Value = R?, R>(param1: Swift.String, store: Foundation.UserDefaults);
}