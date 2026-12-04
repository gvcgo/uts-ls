import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A property wrapper type that reads and writes to persisted, per-scene
 
storage.
 */
export class SceneStorage<Value>{
    /**
     * The underlying value referenced by the state variable.
     */
    wrappedValue: Value
    /**
     * A binding to the state value.
     */
    projectedValue: SwiftUI.Binding<Value>
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value = Swift.Bool>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value = Swift.Int>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value = Swift.Double>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value = Swift.String>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value = Foundation.URL>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value = Foundation.Data>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel wrappedValue
     * @paramLabel _
     */
    constructor<Value>(wrappedValue: Value, param2: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = Swift.Bool?>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = Swift.Int?>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = Swift.Double?>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = Swift.String?>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = Foundation.URL?>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = Foundation.Data?>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = R?, R>(param1: Swift.String);
    /**
     * Creates a property that can save and restore an Optional string,
 
transforming it to an Optional 
 data type.
     * @paramLabel _
     */
    constructor<Value = R?, R>(param1: Swift.String);
}