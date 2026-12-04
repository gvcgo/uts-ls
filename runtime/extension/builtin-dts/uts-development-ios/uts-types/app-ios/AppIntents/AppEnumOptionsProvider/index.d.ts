import * as AppIntents from 'AppIntents';

export class AppEnumOptionsProvider<Enum>{
    /**
     * @paramLabel supportedValues
     */
    constructor<Enum>(supportedValues: Enum[]);
    results<Enum>(): Enum[];
}