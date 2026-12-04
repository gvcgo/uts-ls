import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class AppDependency<Value>{
    projectedValue: AppIntents.AppDependency<Value>
    wrappedValue: Value
    /**
     * @paramLabel key
     * @paramLabel manager
     */
    constructor<Value>(key: Swift.AnyHashable, manager: AppIntents.AppDependencyManager);
    /**
     * @paramLabel key
     * @paramLabel manager
     * @paramLabel default
     */
    constructor<Value>(key: Swift.AnyHashable, manager: AppIntents.AppDependencyManager, _default: (param0: void)=> Value);
    /**
     * @paramLabel key
     * @paramLabel manager
     * @paramLabel default
     */
    constructor<Value>(key: Swift.AnyHashable, manager: AppIntents.AppDependencyManager, _default: (param0: void)=> Value);
}