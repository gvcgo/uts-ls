import * as SceneKit from 'SceneKit';

export interface SCNCameraControllerDelegate<SCNCameraControllerDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel for
     */
    cameraInertiaWillStart<SCNCameraControllerDelegate>(_for: SceneKit.SCNCameraController): void;
    /**
     * @paramLabel for
     */
    cameraInertiaDidEnd<SCNCameraControllerDelegate>(_for: SceneKit.SCNCameraController): void;
}