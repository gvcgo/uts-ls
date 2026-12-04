export * from "./OwnershipTransferCompletionResult"
export * from "./OwnershipTransferMode"

import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class SynchronizationComponent{
    identifier: Swift.UInt64
    isOwner: Swift.Bool
    ownershipTransferMode: RealityKit.SynchronizationComponent.OwnershipTransferMode
    constructor();
}