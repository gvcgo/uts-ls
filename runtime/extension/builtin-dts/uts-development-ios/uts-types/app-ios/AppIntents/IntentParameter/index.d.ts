export * from "./DateKind"
export * from "./Volume"
export * from "./Temperature"
export * from "./Speed"
export * from "./Mass"
export * from "./Length"
export * from "./Energy"
export * from "./Duration"
export * from "./DoubleControlStyle"
export * from "./PlacemarkDisplayStyle"
export * from "./IntControlStyle"

import * as AppIntents from 'AppIntents';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Value from 'Value';

export class IntentParameter<Value>{
    defaultValue: Value.UnwrappedType
    title: Foundation.LocalizedStringResource
    isOptional: Swift.Bool
    projectedValue: AppIntents.IntentParameter<Value>
    wrappedValue: Value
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
    /**
     * @paramLabel _
     */
    requestValue<Value>(param1: AppIntents.IntentDialog): Error;
    controlStyle: AppIntents.IntentParameter
    currencyCodes: Swift.String[]
    inclusiveRange: [Foundation.Decimal, Foundation.Decimal]
    displayStyle: AppIntents.IntentParameter
    controlStyle: AppIntents.IntentParameter
    dateKind: AppIntents.IntentParameter
    inputOptions: Swift.String.IntentInputOptions
    parameterMode: AppIntents.IntentPerson.ParameterMode
    dateKind: AppIntents.IntentParameter
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel displayName
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, displayName: Swift.Bool.IntentDisplayName, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel displayName
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, displayName: Swift.Bool.IntentDisplayName, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    displayName: Swift.Bool.IntentDisplayName
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel controlStyle
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, controlStyle: AppIntents.IntentParameter, inclusiveRange: [Value.ValueType, Value.ValueType], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel kind
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, kind: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel displayStyle
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, displayStyle: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel displayStyle
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, displayStyle: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel displayStyle
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, displayStyle: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel displayStyle
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, displayStyle: AppIntents.IntentParameter, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel inputOptions
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, inputOptions: Swift.String.IntentInputOptions, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel inputOptions
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, inputOptions: Swift.String.IntentInputOptions, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel inputOptions
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, inputOptions: Swift.String.IntentInputOptions, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel inputOptions
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, inputOptions: Swift.String.IntentInputOptions, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel query
     */
    constructor<Value, Query>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, query: Query);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel supportedTypeIdentifiers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, supportedTypeIdentifiers: Swift.String[], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel supportedTypeIdentifiers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, supportedTypeIdentifiers: Swift.String[], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel supportedTypeIdentifiers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, supportedTypeIdentifiers: Swift.String[], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel supportedTypeIdentifiers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, supportedTypeIdentifiers: Swift.String[], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel mode
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, mode: AppIntents.IntentPerson.ParameterMode, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel mode
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, mode: AppIntents.IntentPerson.ParameterMode, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel mode
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, mode: AppIntents.IntentPerson.ParameterMode, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel mode
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, mode: AppIntents.IntentPerson.ParameterMode, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel currencyCodes
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, currencyCodes: Swift.String[], inclusiveRange: [Foundation.Decimal, Foundation.Decimal], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel currencyCodes
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, currencyCodes: Swift.String[], inclusiveRange: [Foundation.Decimal, Foundation.Decimal], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel currencyCodes
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, currencyCodes: Swift.String[], inclusiveRange: [Foundation.Decimal, Foundation.Decimal], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel currencyCodes
     * @paramLabel inclusiveRange
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     * @paramLabel resolvers
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, currencyCodes: Swift.String[], inclusiveRange: [Foundation.Decimal, Foundation.Decimal], requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel supportedValues
     */
    constructor<Value, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, supportedValues: Value.ValueType[]);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel supportedValues
     * @paramLabel resolvers
     */
    constructor<Value, Spec, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, supportedValues: Value.ValueType[], resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel supportedValues
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, supportedValues: Value.ValueType[], optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel supportedValues
     */
    constructor<Value, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, supportedValues: Value.ValueType[]);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel supportedValues
     * @paramLabel resolvers
     */
    constructor<Value, Spec, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, supportedValues: Value.ValueType[], resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel default
     * @paramLabel requestValueDialog
     * @paramLabel requestDisambiguationDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel supportedValues
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider, Value.ValueType>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, _default: Value.UnwrappedType, requestValueDialog: AppIntents.IntentDialog, requestDisambiguationDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, supportedValues: Value.ValueType[], optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     */
    constructor<Value>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel defaultUnit
     * @paramLabel defaultUnitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, defaultUnit: AppIntents.IntentParameter, defaultUnitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel defaultValue
     * @paramLabel unit
     * @paramLabel unitAdjustForLocale
     * @paramLabel supportsNegativeNumbers
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     */
    constructor<Value, Spec>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, defaultValue: Swift.Double, unit: AppIntents.IntentParameter, unitAdjustForLocale: Swift.Bool, supportsNegativeNumbers: Swift.Bool, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel optionsProvider
     */
    constructor<Value, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, optionsProvider: OptionsProvider);
    /**
     * @paramLabel title
     * @paramLabel description
     * @paramLabel requestValueDialog
     * @paramLabel inputConnectionBehavior
     * @paramLabel resolvers
     * @paramLabel optionsProvider
     */
    constructor<Value, Spec, OptionsProvider>(title: Foundation.LocalizedStringResource, description: Foundation.LocalizedStringResource, requestValueDialog: AppIntents.IntentDialog, inputConnectionBehavior: AppIntents.InputConnectionBehavior, resolvers: (param0: void)=> Spec, optionsProvider: OptionsProvider);
    unit: AppIntents.IntentParameter
    defaultUnit: AppIntents.IntentParameter
    unitAdjustForLocale: Swift.Bool
    supportsNegativeNumbers: Swift.Bool
}