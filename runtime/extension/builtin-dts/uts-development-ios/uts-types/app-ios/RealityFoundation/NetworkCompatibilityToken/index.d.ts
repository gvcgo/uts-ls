export * from "./Compatibility"

import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class NetworkCompatibilityToken{
    static local: RealityKit.NetworkCompatibilityToken
    /**
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * @paramLabel _
     */
    compatibilityWith(param1: RealityKit.NetworkCompatibilityToken): RealityKit.NetworkCompatibilityToken.Compatibility;
}