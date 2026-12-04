export * from "./Iterator"

import * as Swift from 'Swift';
import * as RealityFoundation from 'RealityFoundation';

export class MeshBuffer<Element>{
    makeIterator<Element>(): RealityFoundation.MeshBuffer;
    count: Swift.Int
    rate: RealityFoundation.MeshBuffers.Rate
    elements: Element[]
    /**
     * @paramLabel _
     */
    usingRate<Element>(param1: RealityFoundation.MeshBuffers.Rate): RealityFoundation.MeshBuffer<Element>;
    /**
     * @paramLabel _
     */
    forEach<Element>(param1: (param0: [Element, Element])=> void): void;
    /**
     * @paramLabel _
     */
    forEach<Element>(param1: (param0: [Element, Element, Element])=> void): void;
    /**
     * @paramLabel _
     */
    forEach<Element>(param1: (param0: [Element, Element, Element, Element])=> void): void;
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Int8>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.Int8>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Int8, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.UInt8>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.UInt8>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.UInt8, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Int16>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.Int16>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Int16, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.UInt16>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.UInt16>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.UInt16, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Int32>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.Int32>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Int32, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.UInt32>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.UInt32>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.UInt32, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Float>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.Float>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Float, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Double>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.Double>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.Double, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.SIMD2<Swift.Float>>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.SIMD2<Swift.Float>>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.SIMD2<Swift.Float>, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.SIMD3<Swift.Float>>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.SIMD3<Swift.Float>>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.SIMD3<Swift.Float>, S>(param1: S);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.SIMD4<Swift.Float>>(param1: Element[]);
    /**
     * @paramLabel elements
     * @paramLabel indices
     */
    constructor<Element = Swift.SIMD4<Swift.Float>>(elements: Element[], indices: Swift.UInt32[]);
    /**
     * @paramLabel _
     */
    constructor<Element = Swift.SIMD4<Swift.Float>, S>(param1: S);
}