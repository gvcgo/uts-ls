import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ModelIO from 'ModelIO';

/**
 * An indexed container for 3D objects and associated information, such as transform hierarchies, meshes, cameras, and lights. 
 */
export class MDLAsset extends ObjectiveC.NSObject{
    /**
     * Initializes an asset from the file at the specified URL, using the specified options for allocating and transforming data during import.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes an asset from the file at the specified URL, using the specified options for allocating and transforming data during import.
     * @paramLabel url
     * @paramLabel vertexDescriptor
     * @paramLabel bufferAllocator
     */
    constructor(url: Foundation.URL, vertexDescriptor: ModelIO.MDLVertexDescriptor, bufferAllocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Initializes an asset from the file at the specified URL, using the specified options for allocating and transforming data during import.
     * @paramLabel bufferAllocator
     */
    constructor(bufferAllocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Initializes an asset from the file at the specified URL, using the specified options for allocating and transforming data during import.
     * @paramLabel url
     * @paramLabel vertexDescriptor
     * @paramLabel bufferAllocator
     * @paramLabel preserveTopology
     * @paramLabel error
     */
    constructor(url: Foundation.URL, vertexDescriptor: ModelIO.MDLVertexDescriptor, bufferAllocator: ModelIO.MDLMeshBufferAllocator, preserveTopology: Swift.Bool, error: Swift.AutoreleasingUnsafeMutablePointer);
    /**
     * Writes asset data to a file at the specified URL and reports errors that occur during export.
     * @paramLabel to
     */
    export(to: Foundation.URL): void;
    /**
     * Returns the top-level object at the specified index in the asset.
     * @paramLabel atPath
     */
    object(atPath: Swift.String): ModelIO.MDLObject;
    /**
     * Returns a Boolean value that indicates whether the 
 class can read asset data from files with the specified extension.
     * @paramLabel _
     */
    static canImportFileExtension(param1: Swift.String): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the 
 class can write asset data as a file with the specified format extension.
     * @paramLabel _
     */
    static canExportFileExtension(param1: Swift.String): Swift.Bool;
    /**
     * Returns all objects contained in the asset of the specified class.
     * @paramLabel of
     */
    childObjects(of: Swift.AnyObject.Type): ModelIO.MDLObject[];
    loadTextures(): void;
    /**
     * Returns the minimum region entirely enclosing the asset’s contents at the specified time sample.
     * @paramLabel atTime
     */
    boundingBox(atTime: Swift.Double): ModelIO.MDLAxisAlignedBoundingBox;
    /**
     * The minimum region entirely enclosing the asset’s contents.
     */
    boundingBox: ModelIO.MDLAxisAlignedBoundingBox
    /**
     * The time interval between data samples in the asset.
     */
    frameInterval: Swift.Double
    /**
     * The timestamp for the first timed data sample in the asset.
     */
    startTime: Swift.Double
    /**
     * The timestamp for the last timed data sample in the asset.
     */
    endTime: Swift.Double
    upAxis: Swift.SIMD3<Swift.Float>
    /**
     * The URL from which the asset was loaded, if available.
     */
    url: Foundation.URL
    resolver: ModelIO.MDLAssetResolver
    /**
     * An object responsible for allocating mesh vertex data loaded from the asset.
     */
    bufferAllocator: ModelIO.MDLMeshBufferAllocator
    /**
     * The description of the vertex data format to be used for loading mesh data from the asset.
     */
    vertexDescriptor: ModelIO.MDLVertexDescriptor
    /**
     * Adds the specified object to the asset’s list of top-level objects.
     * @paramLabel _
     */
    add(param1: ModelIO.MDLObject): void;
    /**
     * Removes the specified object from the asset’s list of top-level objects.
     * @paramLabel _
     */
    remove(param1: ModelIO.MDLObject): void;
    /**
     * The number of top-level objects in the asset.
     */
    count: Swift.Int
    /**
     * Returns the top-level object at the specified index in the asset.
     * @paramLabel at
     */
    object(at: Swift.Int): ModelIO.MDLObject;
    /**
     * An array of objects that can be reused in the asset's object hierarchy through instancing.
     */
    masters: ModelIO.MDLObjectContainerComponent
    originals: ModelIO.MDLObjectContainerComponent
    animations: ModelIO.MDLObjectContainerComponent
    /**
     * Initializes an asset from the file at the specified URL, using the specified options for allocating and transforming data during import.
     */
    constructor();
    /**
     * Automatically creates and places light probes for use in illuminating a scene.
     * @paramLabel withDensity
     * @paramLabel heuristic
     * @paramLabel using
     */
    static placeLightProbes(withDensity: Swift.Float, heuristic: ModelIO.MDLProbePlacement, using: ModelIO.MDLLightProbeIrradianceDataSource): ModelIO.MDLLightProbe[];
}