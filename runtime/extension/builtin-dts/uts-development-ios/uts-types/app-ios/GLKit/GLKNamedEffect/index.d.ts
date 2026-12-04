import * as GLKit from 'GLKit';

/**
 * A standard interface for objects that provide shader-based OpenGL rendering effects.
 */
export interface GLKNamedEffect<GLKNamedEffect>{
    /**
     * Prepares an effect for OpenGL ES rendering.
     */
    prepareToDraw<GLKNamedEffect>(): void;
}