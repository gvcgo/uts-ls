import * as SceneKit from 'SceneKit';

/**
 * The common interface for SceneKit objects that support multipass rendering using 
 objects.
 */
export interface SCNTechniqueSupport<SCNTechniqueSupport> extends NSObjectProtocol{
    /**
     * The technique SceneKit uses when rendering the object.
     */
    technique: SceneKit.SCNTechnique
}