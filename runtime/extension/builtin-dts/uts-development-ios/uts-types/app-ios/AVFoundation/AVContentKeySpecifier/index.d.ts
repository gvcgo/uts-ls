import * as ObjectiveC from 'ObjectiveC';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that uniquely identifies a content key.
 */
export class AVContentKeySpecifier extends ObjectiveC.NSObject{
    /**
     * Creates a content key specifier.
     * @paramLabel forKeySystem
     * @paramLabel identifier
     * @paramLabel options
     */
    constructor(forKeySystem: AVFoundation.AVContentKeySystem, identifier: any, options: );
    /**
     * The key system that generates content keys.
     */
    keySystem: AVFoundation.AVContentKeySystem
    /**
     * The container and protocol-specific key identifier.
     */
    identifier: any
    /**
     * A dictionary of options with which you initialized the specifier.
     */
    options: 
    /**
     * Creates a content key specifier.
     */
    constructor();
}