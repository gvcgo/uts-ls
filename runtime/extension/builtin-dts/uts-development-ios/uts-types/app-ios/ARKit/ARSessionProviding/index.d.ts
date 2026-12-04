import * as ARKit from 'ARKit';

/**
 * An object that provides a session.
 */
export interface ARSessionProviding<ARSessionProviding> extends NSObjectProtocol{
    /**
     * A contract to declare an AR session.
     */
    session: ARKit.ARSession
}