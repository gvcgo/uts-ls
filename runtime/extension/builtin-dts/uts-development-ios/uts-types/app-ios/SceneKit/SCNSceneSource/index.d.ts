export * from "./AnimationImportPolicy"
export * from "./LoadingOption"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * An object that manages the data-reading tasks associated with loading scene contents from a file or data.
 */
export class SCNSceneSource extends ObjectiveC.NSObject{
    /**
     * Initializes a scene source for reading the scene graph contained in an 
 object.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * Initializes a scene source for reading the scene graph contained in an 
 object.
     * @paramLabel data
     * @paramLabel options
     */
    constructor(data: Foundation.Data, options: );
    /**
     * The URL identifying the file from which the scene source was created.
     */
    url: Foundation.URL
    /**
     * The data object from which the scene source loads scene content.
     */
    data: Foundation.Data
    /**
     * Instantiates a scene from the scene source with the specified options.
     * @paramLabel options
     * @paramLabel statusHandler
     */
    scene(options: , statusHandler: (param0: [Swift.Float, SceneKit.SCNSceneSourceStatus, Error, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> void): SceneKit.SCNScene;
    /**
     * Instantiates a scene from the scene source with the specified options.
     * @paramLabel options
     */
    scene(options: ): SceneKit.SCNScene;
    /**
     * Returns metadata about the scene.
     * @paramLabel forKey
     */
    property(forKey: Swift.String): any;
    /**
     * Returns the identifiers for all objects in the scene source of the specified class.
     * @paramLabel withClass
     */
    identifiersOfEntries(withClass: Swift.AnyObject.Type): Swift.String[];
    /**
     * Loads and returns all objects in the scene source that pass the test in a given block.
     * @paramLabel passingTest
     */
    entries(passingTest: (param0: [any, Swift.String, Swift.UnsafeMutablePointer<ObjectiveC.ObjCBool>])=> Swift.Bool): any[];
    /**
     * Initializes a scene source for reading the scene graph contained in an 
 object.
     */
    constructor();
    /**
     * @paramLabel _
     * @paramLabel withClass
     */
    entryWithIdentifier<T>(param1: Swift.String, withClass: T): T;
}