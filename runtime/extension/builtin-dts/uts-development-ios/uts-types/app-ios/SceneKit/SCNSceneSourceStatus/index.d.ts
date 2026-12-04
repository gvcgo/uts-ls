/**
 * Constants identifying phases of SceneKit’s scene loading process, used in a 
 block.
 */
export enum SCNSceneSourceStatus{
    error,
    parsing,
    validating,
    processing,
    complete,
}