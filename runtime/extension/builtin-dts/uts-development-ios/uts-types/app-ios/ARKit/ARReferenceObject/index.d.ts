import * as ObjectiveC from 'ObjectiveC';
import * as simd from 'simd';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * The description of a 3D object that you want ARKit to detect in the physical environment.
 */
export class ARReferenceObject extends ObjectiveC.NSObject{
    /**
     * A descriptive name for the reference object.
     */
    name: Swift.String
    /**
     * The center point of the reference object's space-mapping data.
     */
    center: Swift.SIMD3<Swift.Float>
    /**
     * The size of the reference object's space-mapping data.
     */
    extent: Swift.SIMD3<Swift.Float>
    /**
     * A scale factor for the local coordinate space the reference object defines.
     */
    scale: Swift.SIMD3<Swift.Float>
    resourceGroupName: Swift.String
    /**
     * A coarse representation of the space-mapping data contained in the reference object.
     */
    rawFeaturePoints: ARKit.ARPointCloud
    /**
     * Loads all reference objects in the specified AR Resource Group in your Xcode project's asset catalog.
     * @paramLabel inGroupNamed
     * @paramLabel bundle
     */
    static referenceObjects(inGroupNamed: Swift.String, bundle: Foundation.Bundle): Swift.Set<ARKit.ARReferenceObject>;
    /**
     * Loads a reference object from the specified file URL.
     * @paramLabel archiveURL
     */
    constructor(archiveURL: Foundation.URL);
    /**
     * Writes a binary representation of the object to the specified file URL.
     * @paramLabel to
     * @paramLabel previewImage
     */
    export(to: Foundation.URL, previewImage: UIKit.UIImage): void;
    /**
     * Returns a new reference object created by applying the specified transform to this reference object's geometric data.
     * @paramLabel _
     */
    applyingTransform(param1: simd.simd_float4x4): ARKit.ARReferenceObject;
    /**
     * Returns a new reference object that combines spatial information from both this reference object and another.
     * @paramLabel _
     */
    merging(param1: ARKit.ARReferenceObject): ARKit.ARReferenceObject;
    /**
     * The standard filename extension for exported 
 instances.
     */
    static archiveExtension: Swift.String
}