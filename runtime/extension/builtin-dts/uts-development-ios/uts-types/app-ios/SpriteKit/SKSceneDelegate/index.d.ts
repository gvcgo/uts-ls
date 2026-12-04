import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * Methods that, when implemented, allow any class to participate in the SpriteKit render loop callbacks.
 */
export interface SKSceneDelegate<SKSceneDelegate> extends NSObjectProtocol{
    /**
     * Tells you to perform any app specific logic to update your scene. 
     * @paramLabel _
     * @paramLabel for
     */
    update<SKSceneDelegate>(param1: Swift.Double, _for: SpriteKit.SKScene): void;
    /**
     * Tells you to peform any necessary logic after scene actions are evaluated.
     * @paramLabel for
     */
    didEvaluateActions<SKSceneDelegate>(_for: SpriteKit.SKScene): void;
    /**
     * Tells you to peform any necessary logic after physics simulations are performed.
     * @paramLabel for
     */
    didSimulatePhysics<SKSceneDelegate>(_for: SpriteKit.SKScene): void;
    /**
     * Tells you to peform any necessary logic after constraints are applied.
     * @paramLabel for
     */
    didApplyConstraints<SKSceneDelegate>(_for: SpriteKit.SKScene): void;
    /**
     * Tells you to peform any necessary logic after the scene has finished all of the steps required to process animations.
     * @paramLabel for
     */
    didFinishUpdate<SKSceneDelegate>(_for: SpriteKit.SKScene): void;
}