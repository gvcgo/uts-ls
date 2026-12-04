/**
 * Stages of SceneKit’s particle simulation process into which you can insert modifier blocks, used by the 
 method.
 */
export enum SCNParticleModifierStage{
    preDynamics,
    postDynamics,
    preCollision,
    postCollision,
}