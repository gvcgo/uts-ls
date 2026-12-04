import * as SceneKit from 'SceneKit';

/**
 * The interface for tracking errors that occur when compiling shader source code.
 */
export interface SCNProgramDelegate<SCNProgramDelegate> extends NSObjectProtocol{
    /**
     * Invoked on the delegate to let it unbind program values and/or also unbind associated graphic resources (such as textures).
     * @paramLabel _
     * @paramLabel handleError
     */
    program<SCNProgramDelegate>(param1: SceneKit.SCNProgram, handleError: Error): void;
}