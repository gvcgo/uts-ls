import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export namespace SCNSceneSource{
    /**
     * Options for creating scene sources and loading the scenes they contain.
     */
    export class LoadingOption{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An option for automatically generating surface normals if they are absent when loading geometry.
         */
        static createNormalsIfAbsent: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option to validate scene files while loading.
         */
        static checkConsistency: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option for automatically merging portions of a scene graph during loading.
         */
        static flattenScene: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option to limit filesystem and network access for external resources referenced by a scene file.
         */
        static useSafeMode: SceneKit.SCNSceneSource.LoadingOption
        /**
         * Locations to use for resolving relative URLs to external resources.
         */
        static assetDirectoryURLs: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option to attempt loading external resources using their URLs as specified in a scene file.
         */
        static overrideAssetURLs: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option to interpret scene files exactly as specified by the scene file format.
         */
        static strictConformance: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option for whether to automatically scale the scene’s contents.
         */
        static convertUnitsToMeters: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option for whether to transform assets loaded from the scene file for use in a coordinate system where the y-axis points up.
         */
        static convertToYUp: SceneKit.SCNSceneSource.LoadingOption
        /**
         * An option for controlling the playback of animations in a scene file.
         */
        static animationImportPolicy: SceneKit.SCNSceneSource.LoadingOption
        static preserveOriginalTopology: SceneKit.SCNSceneSource.LoadingOption
    }
}