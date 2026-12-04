import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as IOSurface from 'IOSurface';

/**
 * Data type representing an IOSurface opaque object.
 */
export class IOSurface extends ObjectiveC.NSObject{
    /**
     * @paramLabel properties
     */
    constructor(properties: );
    /**
     * @paramLabel options
     * @paramLabel seed
     */
    lock(options: IOSurface.IOSurfaceLockOptions, seed: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
    /**
     * @paramLabel options
     * @paramLabel seed
     */
    unlock(options: IOSurface.IOSurfaceLockOptions, seed: Swift.UnsafeMutablePointer<Swift.UInt32>): Swift.Int32;
    allocationSize: Swift.Int
    width: Swift.Int
    height: Swift.Int
    baseAddress: Swift.UnsafeMutableRawPointer
    pixelFormat: Swift.UInt32
    bytesPerRow: Swift.Int
    bytesPerElement: Swift.Int
    elementWidth: Swift.Int
    elementHeight: Swift.Int
    seed: Swift.UInt32
    planeCount: Swift.Int
    /**
     * @paramLabel at
     */
    widthOfPlane(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    heightOfPlane(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    bytesPerRowOfPlane(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    bytesPerElementOfPlane(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    elementWidthOfPlane(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    elementHeightOfPlane(at: Swift.Int): Swift.Int;
    /**
     * @paramLabel at
     */
    baseAddressOfPlane(at: Swift.Int): Swift.UnsafeMutableRawPointer;
    /**
     * @paramLabel _
     * @paramLabel forKey
     */
    setAttachment(param1: any, forKey: Swift.String): void;
    /**
     * @paramLabel forKey
     */
    attachment(forKey: Swift.String): any;
    /**
     * @paramLabel forKey
     */
    removeAttachment(forKey: Swift.String): void;
    /**
     * @paramLabel _
     */
    setAllAttachments(param1: ): void;
    allAttachments(): ;
    removeAllAttachments(): void;
    isInUse: Swift.Bool
    incrementUseCount(): void;
    decrementUseCount(): void;
    localUseCount: Swift.Int32
    allowsPixelSizeCasting: Swift.Bool
    /**
     * @paramLabel _
     * @paramLabel oldState
     */
    setPurgeable(param1: IOSurface.IOSurfacePurgeabilityState, oldState: Swift.UnsafeMutablePointer<IOSurface.IOSurfacePurgeabilityState>): Swift.Int32;
    constructor();
}