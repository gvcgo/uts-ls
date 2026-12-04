import * as AppIntents from 'AppIntents';
import * as Self from 'Self';

export interface DynamicOptionsProvider<DynamicOptionsProvider, Self.DefaultValue, Self.Result>{
    results<DynamicOptionsProvider>(): Self.Result;
    defaultResult<DynamicOptionsProvider>(): Self.DefaultValue;
    defaultResult<DynamicOptionsProvider>(): Self.DefaultValue;
}