import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

/**
 * An object that manages a Metal buffer used by a custom shader program. 
 */
export interface SCNBufferStream<SCNBufferStream> extends NSObjectProtocol{
    /**
     * Copies the specified data bytes into the underlying Metal buffer for use by a shader.
     * @paramLabel _
     * @paramLabel count
     */
    writeBytes<SCNBufferStream>(param1: Swift.UnsafeRawPointer, count: Swift.Int): void;
}