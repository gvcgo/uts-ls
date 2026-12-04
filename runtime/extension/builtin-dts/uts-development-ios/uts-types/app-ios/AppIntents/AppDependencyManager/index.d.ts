export * from "./Error"

import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class AppDependencyManager{
    static shared: AppIntents.AppDependencyManager
    constructor();
    /**
     * @paramLabel key
     * @paramLabel dependency
     */
    add<Dependency>(key: Swift.AnyHashable, dependency: (param0: void)=> Dependency): void;
    /**
     * @paramLabel key
     * @paramLabel dependency
     */
    add<Dependency>(key: Swift.AnyHashable, dependency: (param0: void)=> (param0: void)=> Dependency): void;
    /**
     * @paramLabel key
     * @paramLabel dependency
     */
    add<Dependency>(key: Swift.AnyHashable, dependency: (param0: void)=> Dependency): void;
}