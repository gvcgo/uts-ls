import * as Self from 'Self';

/**
 * A protocol whose conformers provide a configuration instance to help encode types that don’t support encoding by themselves.
 */
export interface EncodingConfigurationProviding{
    /**
     * The configuration instance that assists in encoding another type.
     */
}

export namespace EncodingConfigurationProviding{
    export var encodingConfiguration: Self.EncodingConfiguration
}