import * as Value from 'Value';
import * as AppIntents from 'AppIntents';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

export class IntentParameterContext<Value>{
    isOptional: Swift.Bool
    title: Foundation.LocalizedStringResource
    controlStyle: AppIntents.IntentParameter
    inclusiveRange: [Swift.Int, Swift.Int]
    currencyCodes: Swift.String[]
    inclusiveRange: [Foundation.Decimal, Foundation.Decimal]
    displayStyle: AppIntents.IntentParameter
    controlStyle: AppIntents.IntentParameter
    inclusiveRange: [Swift.Double, Swift.Double]
    /**
     * @paramLabel _
     */
    requestValue<Value>(param1: AppIntents.IntentDialog): Value.ValueType;
    /**
     * @paramLabel among
     * @paramLabel dialog
     */
    requestDisambiguation<Value>(among: Value.ValueType[], dialog: AppIntents.IntentDialog): Value.ValueType;
    /**
     * @paramLabel for
     * @paramLabel dialog
     */
    requestConfirmation<Value>(_for: Value.ValueType, dialog: AppIntents.IntentDialog): Swift.Bool;
    /**
     * @paramLabel _
     */
    needsValueError<Value>(param1: AppIntents.IntentDialog): AppIntents.AppIntentError;
    /**
     * @paramLabel among
     * @paramLabel dialog
     */
    needsDisambiguationError<Value>(among: Value.ValueType[], dialog: AppIntents.IntentDialog): AppIntents.AppIntentError;
    dateKind: AppIntents.IntentParameter
    parameterMode: AppIntents.IntentPerson.ParameterMode
    dateKind: AppIntents.IntentParameter
    displayName: Swift.Bool.IntentDisplayName
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
}