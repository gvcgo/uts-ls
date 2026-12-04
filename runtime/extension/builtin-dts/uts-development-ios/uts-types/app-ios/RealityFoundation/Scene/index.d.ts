export * from "./AnchorCollection"
export * from "./Publisher"

import * as simd from 'simd';
import * as Combine from 'Combine';
import * as RealityFoundation from 'RealityFoundation';
import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class Scene{
    name: Swift.String
    anchors: RealityKit.Scene.AnchorCollection
    /**
     * @paramLabel _
     */
    addAnchor(param1: RealityKit.HasAnchoring): void;
    /**
     * @paramLabel _
     */
    removeAnchor(param1: RealityKit.HasAnchoring): void;
    /**
     * @paramLabel named
     */
    findEntity(named: Swift.String): RealityKit.Entity;
    synchronizationService: RealityKit.SynchronizationService
    /**
     * @paramLabel _
     */
    performQuery(param1: RealityFoundation.EntityQuery): RealityFoundation.QueryResult<RealityKit.Entity>;
    /**
     * @paramLabel to
     * @paramLabel on
     * @paramLabel _
     */
    subscribe<E>(to: E, on: RealityKit.EventSource, param3: (param0: (E))=> void): Combine.Cancellable;
    /**
     * @paramLabel for
     * @paramLabel on
     */
    publisher<E>(_for: E, on: RealityKit.EventSource): RealityKit.Scene.Publisher<E>;
    /**
     * @paramLabel to
     * @paramLabel on
     * @paramLabel componentType
     * @paramLabel _
     */
    subscribe<E>(to: E, on: RealityKit.EventSource, componentType: RealityKit.Component.Type, param4: (param0: (E))=> void): Combine.Cancellable;
    /**
     * @paramLabel for
     * @paramLabel on
     * @paramLabel componentType
     */
    publisher<E>(_for: E, on: RealityKit.EventSource, componentType: RealityKit.Component.Type): RealityKit.Scene.Publisher<E>;
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
    id: Swift.UInt64
    /**
     * @paramLabel origin
     * @paramLabel direction
     * @paramLabel length
     * @paramLabel query
     * @paramLabel mask
     * @paramLabel relativeTo
     */
    raycast(origin: Swift.SIMD3<Swift.Float>, direction: Swift.SIMD3<Swift.Float>, length: Swift.Float, query: RealityKit.CollisionCastQueryType, mask: RealityKit.CollisionGroup, relativeTo: RealityKit.Entity): RealityKit.CollisionCastHit[];
    /**
     * @paramLabel from
     * @paramLabel to
     * @paramLabel query
     * @paramLabel mask
     * @paramLabel relativeTo
     */
    raycast(from: Swift.SIMD3<Swift.Float>, to: Swift.SIMD3<Swift.Float>, query: RealityKit.CollisionCastQueryType, mask: RealityKit.CollisionGroup, relativeTo: RealityKit.Entity): RealityKit.CollisionCastHit[];
    /**
     * @paramLabel convexShape
     * @paramLabel fromPosition
     * @paramLabel fromOrientation
     * @paramLabel toPosition
     * @paramLabel toOrientation
     * @paramLabel query
     * @paramLabel mask
     * @paramLabel relativeTo
     */
    convexCast(convexShape: RealityKit.ShapeResource, fromPosition: Swift.SIMD3<Swift.Float>, fromOrientation: simd.simd_quatf, toPosition: Swift.SIMD3<Swift.Float>, toOrientation: simd.simd_quatf, query: RealityKit.CollisionCastQueryType, mask: RealityKit.CollisionGroup, relativeTo: RealityKit.Entity): RealityKit.CollisionCastHit[];
}