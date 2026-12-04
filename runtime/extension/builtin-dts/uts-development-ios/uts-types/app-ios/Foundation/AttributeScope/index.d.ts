import * as Foundation from 'Foundation';

/**
 * A type that organizes attributes into a grouping, and supports dynamic member lookup and serialization of attribute keys.
 */
export interface AttributeScope<AttributeScope> extends EncodingConfigurationProviding, DecodingConfigurationProviding{
    /**
     * The configuration for decoding the attribute scope.
     */
    /**
     * The configuration for encoding the attribute scope.
     */
    /**
     * The configuration for encoding the attribute scope.
     */
    /**
     * The configuration for decoding the attribute scope.
     */
}

export namespace AttributeScope{
    export var decodingConfiguration: Foundation.AttributeScopeCodableConfiguration
    export var encodingConfiguration: Foundation.AttributeScopeCodableConfiguration
    export var encodingConfiguration: Foundation.AttributeScopeCodableConfiguration
    export var decodingConfiguration: Foundation.AttributeScopeCodableConfiguration
}