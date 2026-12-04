import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export interface HasSynchronization<HasSynchronization>{
    synchronization: RealityKit.SynchronizationComponent
    isOwner: Swift.Bool
    /**
     * @paramLabel timeout
     * @paramLabel _
     */
    requestOwnership<HasSynchronization>(timeout: Swift.Double, param2: (param0: (RealityKit.SynchronizationComponent.OwnershipTransferCompletionResult))=> void): void;
    /**
     * @paramLabel _
     */
    withUnsynchronized<HasSynchronization>(param1: (param0: void)=> void): void;
}