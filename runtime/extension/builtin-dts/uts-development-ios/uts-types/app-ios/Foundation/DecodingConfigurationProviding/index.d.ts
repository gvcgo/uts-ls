import * as Self from 'Self';

/**
 * A protocol whose conformers provide a configuration instance to help decode types that don’t support encoding by themselves.
 */
export interface DecodingConfigurationProviding{
    /**
     * The configuration instance that assists in decoding another type.
     */
}

export namespace DecodingConfigurationProviding{
    export var decodingConfiguration: Self.DecodingConfiguration
}