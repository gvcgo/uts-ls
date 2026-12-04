import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SceneKit from 'SceneKit';

/**
 * A scene graph node that serves as a placeholder for content to be loaded from a separate scene file. 
 */
export class SCNReferenceNode extends SceneKit.SCNNode{
    /**
     * Initializes a node whose content is to be loaded from the referenced URL.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes a node whose content is to be loaded from the referenced URL.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The URL to a scene file from which to load content for the reference node.
     */
    referenceURL: Foundation.URL
    /**
     * An option for whether to load the node’s content automatically.
     */
    loadingPolicy: SceneKit.SCNReferenceLoadingPolicy
    /**
     * Loads content into the node from its referenced external scene file.
     */
    load(): void;
    /**
     * Removes the node’s children and marks the node as not loaded.
     */
    unload(): void;
    /**
     * A Boolean value that indicates whether the reference node has already loaded its content.
     */
    isLoaded: Swift.Bool
    /**
     * Initializes a node whose content is to be loaded from the referenced URL.
     */
    constructor();
}