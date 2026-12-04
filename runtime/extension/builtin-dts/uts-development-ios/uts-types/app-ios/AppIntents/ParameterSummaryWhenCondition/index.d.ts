import * as Parameter from 'Parameter';
import * as Value from 'Value';
import * as ValueType from 'ValueType';
import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class ParameterSummaryWhenCondition<Intent, WhenCondition, Otherwise>{
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter>(param1: Swift.KeyPath<Intent, Parameter>, param2: AppIntents.HasValueComparisonOperator, param3: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, ValueType = Parameter.Value, Parameter>(param1: Swift.KeyPath<Intent, Parameter>, param2: AppIntents.EquatableComparisonOperator, param3: ValueType, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, ValueType = Parameter.Value, Parameter, ValueType.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, param2: AppIntents.EquatableComparisonOperator, param3: ValueType.ValueType, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, ValueType = Parameter.Value, Parameter, ValueType.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, param2: AppIntents.OneOfComparisonOperator, param3: ValueType.ValueType[], param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, ValueType = Parameter.Value, Parameter>(param1: Swift.KeyPath<Intent, Parameter>, param2: AppIntents.ComparableComparisonOperator, param3: ValueType, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Value = Parameter.Value, Parameter, Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, param2: AppIntents.ComparableComparisonOperator, param3: Value.ValueType, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, identifier: AppIntents.OneOfComparisonOperator, param3: Swift.String[], param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, identifier: AppIntents.OneOfComparisonOperator, param3: Parameter.Value.ValueType.ID[], param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, identifier: AppIntents.EquatableComparisonOperator, param3: Swift.String, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, identifier: AppIntents.EquatableComparisonOperator, param3: Parameter.Value.ValueType.ID, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, IntentType, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<IntentType, Parameter>, identifier: AppIntents.StringComparisonOperator, param3: Swift.String, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, IntentType, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<IntentType, Parameter>, identifier: AppIntents.ComparableComparisonOperator, param3: Parameter.Value.ValueType.ID, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, identifier: AppIntents.StringComparisonOperator, param3: Swift.String, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
    /**
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel _
     * @paramLabel _
     * @paramLabel otherwise
     */
    constructor<Intent, WhenCondition, Otherwise, Parameter, Parameter.Value.ValueType>(param1: Swift.KeyPath<Intent, Parameter>, identifier: AppIntents.ComparableComparisonOperator, param3: Parameter.Value.ValueType.ID, param4: (param0: void)=> WhenCondition, otherwise: (param0: void)=> Otherwise);
}