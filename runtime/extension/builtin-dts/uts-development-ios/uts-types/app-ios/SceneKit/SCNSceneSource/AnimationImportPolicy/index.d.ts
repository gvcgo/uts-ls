import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNSceneSource{
    /**
     * Options for playing animations loaded from a scene file, used with the 
 key in options dictionaries.
     */
    export class AnimationImportPolicy{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Animations loaded from the scene file are immediately added to the scene and played once.
         */
        static play: SceneKit.SCNSceneSource.AnimationImportPolicy
        /**
         * Animations loaded from the scene file are immediately added to the scene and played repeatedly.
         */
        static playRepeatedly: SceneKit.SCNSceneSource.AnimationImportPolicy
        /**
         * Animations are not loaded from the scene file.
         */
        static doNotPlay: SceneKit.SCNSceneSource.AnimationImportPolicy
        /**
         * Animations loaded from the scene file are immediately added to the scene and played according to the scene’s 
 property.
         */
        static playUsingSceneTimeBase: SceneKit.SCNSceneSource.AnimationImportPolicy
    }
}