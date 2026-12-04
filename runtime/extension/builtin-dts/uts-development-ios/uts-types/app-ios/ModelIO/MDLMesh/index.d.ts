import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ModelIO from 'ModelIO';

/**
 * A container for vertex buffer data to be used in rendering a 3D object.
 */
export class MDLMesh extends ModelIO.MDLObject{
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel bufferAllocator
     */
    constructor(bufferAllocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel vertexBuffer
     * @paramLabel vertexCount
     * @paramLabel descriptor
     * @paramLabel submeshes
     */
    constructor(vertexBuffer: ModelIO.MDLMeshBuffer, vertexCount: Swift.Int, descriptor: ModelIO.MDLVertexDescriptor, submeshes: ModelIO.MDLSubmesh[]);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel vertexBuffers
     * @paramLabel vertexCount
     * @paramLabel descriptor
     * @paramLabel submeshes
     */
    constructor(vertexBuffers: ModelIO.MDLMeshBuffer[], vertexCount: Swift.Int, descriptor: ModelIO.MDLVertexDescriptor, submeshes: ModelIO.MDLSubmesh[]);
    /**
     * Returns the vertex data for the specified attribute.
     * @paramLabel forAttributeNamed
     */
    vertexAttributeData(forAttributeNamed: Swift.String): ModelIO.MDLVertexAttributeData;
    /**
     * Returns the vertex data for the specified attribute.
     * @paramLabel forAttributeNamed
     * @paramLabel as
     */
    vertexAttributeData(forAttributeNamed: Swift.String, as: ModelIO.MDLVertexFormat): ModelIO.MDLVertexAttributeData;
    /**
     * The minimum region entirely enclosing the mesh’s vertex positions, expressed in the model coordinate system of the mesh.
     */
    boundingBox: ModelIO.MDLAxisAlignedBoundingBox
    /**
     * A description of the format and layout of the mesh’s vertex buffers.
     */
    vertexDescriptor: ModelIO.MDLVertexDescriptor
    /**
     * The number of vertices in the mesh.
     */
    vertexCount: Swift.Int
    /**
     * The array of buffers that provide vertex data for the mesh.
     */
    vertexBuffers: ModelIO.MDLMeshBuffer[]
    /**
     * The array of submeshes to be used in rendering the mesh.
     */
    submeshes: Foundation.NSMutableArray
    allocator: ModelIO.MDLMeshBufferAllocator
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     */
    constructor();
    /**
     * Adds a vertex attribute to the mesh and creates a new, empty corresponding vertex buffer.
     * @paramLabel withName
     * @paramLabel format
     */
    addAttribute(withName: Swift.String, format: ModelIO.MDLVertexFormat): void;
    /**
     * Adds a vertex attribute to the mesh and creates a new, empty corresponding vertex buffer.
     * @paramLabel withName
     * @paramLabel format
     * @paramLabel type
     * @paramLabel data
     * @paramLabel stride
     */
    addAttribute(withName: Swift.String, format: ModelIO.MDLVertexFormat, type: Swift.String, data: Foundation.Data, stride: Swift.Int): void;
    /**
     * Adds a vertex attribute to the mesh and creates a new, empty corresponding vertex buffer.
     * @paramLabel withName
     * @paramLabel format
     * @paramLabel type
     * @paramLabel data
     * @paramLabel stride
     * @paramLabel time
     */
    addAttribute(withName: Swift.String, format: ModelIO.MDLVertexFormat, type: Swift.String, data: Foundation.Data, stride: Swift.Int, time: Swift.Double): void;
    /**
     * Generates surface normal data for the mesh based on its vertex position data.
     * @paramLabel withAttributeNamed
     * @paramLabel creaseThreshold
     */
    addNormals(withAttributeNamed: Swift.String, creaseThreshold: Swift.Float): void;
    /**
     * Generates surface tangent data for the mesh based on its vertex position, surface normal, and texture coordinate data.
     * @paramLabel forTextureCoordinateAttributeNamed
     * @paramLabel tangentAttributeNamed
     * @paramLabel bitangentAttributeNamed
     */
    addTangentBasis(forTextureCoordinateAttributeNamed: Swift.String, tangentAttributeNamed: Swift.String, bitangentAttributeNamed: Swift.String): void;
    /**
     * Generates surface tangent data for the mesh based on its vertex position, surface normal, and texture coordinate data.
     * @paramLabel forTextureCoordinateAttributeNamed
     * @paramLabel normalAttributeNamed
     * @paramLabel tangentAttributeNamed
     */
    addTangentBasis(forTextureCoordinateAttributeNamed: Swift.String, normalAttributeNamed: Swift.String, tangentAttributeNamed: Swift.String): void;
    /**
     * @paramLabel forTextureCoordinateAttributeNamed
     * @paramLabel normalAttributeNamed
     * @paramLabel tangentAttributeNamed
     */
    addOrthTanBasis(forTextureCoordinateAttributeNamed: Swift.String, normalAttributeNamed: Swift.String, tangentAttributeNamed: Swift.String): void;
    /**
     * @paramLabel forAttributeNamed
     */
    addUnwrappedTextureCoordinates(forAttributeNamed: Swift.String): void;
    /**
     * @paramLabel inAttributeNamed
     */
    flipTextureCoordinates(inAttributeNamed: Swift.String): void;
    /**
     * Modifies the mesh’s vertex buffers so that no vertices are shared by multiple faces.
     */
    makeVerticesUnique(): void;
    makeVerticesUniqueAndReturnError(): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    replaceAttributeNamed(param1: Swift.String, _with: ModelIO.MDLVertexAttributeData): void;
    /**
     * @paramLabel _
     * @paramLabel with
     */
    updateAttributeNamed(param1: Swift.String, _with: ModelIO.MDLVertexAttributeData): void;
    /**
     * @paramLabel _
     */
    removeAttributeNamed(param1: Swift.String): void;
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel boxWithExtent
     * @paramLabel segments
     * @paramLabel inwardNormals
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(boxWithExtent: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD3<Swift.UInt32>, inwardNormals: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel sphereWithExtent
     * @paramLabel segments
     * @paramLabel inwardNormals
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(sphereWithExtent: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD2<Swift.UInt32>, inwardNormals: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel hemisphereWithExtent
     * @paramLabel segments
     * @paramLabel inwardNormals
     * @paramLabel cap
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(hemisphereWithExtent: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD2<Swift.UInt32>, inwardNormals: Swift.Bool, cap: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel cylinderWithExtent
     * @paramLabel segments
     * @paramLabel inwardNormals
     * @paramLabel topCap
     * @paramLabel bottomCap
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(cylinderWithExtent: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD2<Swift.UInt32>, inwardNormals: Swift.Bool, topCap: Swift.Bool, bottomCap: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel capsuleWithExtent
     * @paramLabel cylinderSegments
     * @paramLabel hemisphereSegments
     * @paramLabel inwardNormals
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(capsuleWithExtent: Swift.SIMD3<Swift.Float>, cylinderSegments: Swift.SIMD2<Swift.UInt32>, hemisphereSegments: Swift.Int32, inwardNormals: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel coneWithExtent
     * @paramLabel segments
     * @paramLabel inwardNormals
     * @paramLabel cap
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(coneWithExtent: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD2<Swift.UInt32>, inwardNormals: Swift.Bool, cap: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel planeWithExtent
     * @paramLabel segments
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(planeWithExtent: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD2<Swift.UInt32>, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel icosahedronWithExtent
     * @paramLabel inwardNormals
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    constructor(icosahedronWithExtent: Swift.SIMD3<Swift.Float>, inwardNormals: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh by unifying vertex data from multiple sources with the specified parameters.
     * @paramLabel meshBySubdividingMesh
     * @paramLabel submeshIndex
     * @paramLabel subdivisionLevels
     * @paramLabel allocator
     */
    constructor(meshBySubdividingMesh: ModelIO.MDLMesh, submeshIndex: Swift.Int32, subdivisionLevels: Swift.UInt32, allocator: ModelIO.MDLMeshBufferAllocator);
    /**
     * Creates a mesh in the shape of a rectangular box or cube.
     * @paramLabel withDimensions
     * @paramLabel segments
     * @paramLabel geometryType
     * @paramLabel inwardNormals
     * @paramLabel allocator
     */
    static newBox(withDimensions: Swift.SIMD3<Swift.Float>, segments: Swift.SIMD3<Swift.UInt32>, geometryType: ModelIO.MDLGeometryType, inwardNormals: Swift.Bool, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Creates a mesh in the shape of an ellipsoid or sphere.
     * @paramLabel withRadii
     * @paramLabel radialSegments
     * @paramLabel verticalSegments
     * @paramLabel geometryType
     * @paramLabel inwardNormals
     * @paramLabel hemisphere
     * @paramLabel allocator
     */
    static newEllipsoid(withRadii: Swift.SIMD3<Swift.Float>, radialSegments: Swift.Int, verticalSegments: Swift.Int, geometryType: ModelIO.MDLGeometryType, inwardNormals: Swift.Bool, hemisphere: Swift.Bool, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Generates a mesh in the shape of a right circular or elliptical cylinder.
     * @paramLabel withHeight
     * @paramLabel radii
     * @paramLabel radialSegments
     * @paramLabel verticalSegments
     * @paramLabel geometryType
     * @paramLabel inwardNormals
     * @paramLabel allocator
     */
    static newCylinder(withHeight: Swift.Float, radii: Swift.SIMD2<Swift.Float>, radialSegments: Swift.Int, verticalSegments: Swift.Int, geometryType: ModelIO.MDLGeometryType, inwardNormals: Swift.Bool, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * @paramLabel withHeight
     * @paramLabel radii
     * @paramLabel radialSegments
     * @paramLabel verticalSegments
     * @paramLabel hemisphereSegments
     * @paramLabel geometryType
     * @paramLabel inwardNormals
     * @paramLabel allocator
     */
    static newCapsule(withHeight: Swift.Float, radii: Swift.SIMD2<Swift.Float>, radialSegments: Swift.Int, verticalSegments: Swift.Int, hemisphereSegments: Swift.Int, geometryType: ModelIO.MDLGeometryType, inwardNormals: Swift.Bool, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Generates a mesh in the shape of an elliptical or circular cone.
     * @paramLabel withHeight
     * @paramLabel radii
     * @paramLabel radialSegments
     * @paramLabel verticalSegments
     * @paramLabel geometryType
     * @paramLabel inwardNormals
     * @paramLabel allocator
     */
    static newEllipticalCone(withHeight: Swift.Float, radii: Swift.SIMD2<Swift.Float>, radialSegments: Swift.Int, verticalSegments: Swift.Int, geometryType: ModelIO.MDLGeometryType, inwardNormals: Swift.Bool, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Generates a mesh in the shape of a rectangular plane.
     * @paramLabel withDimensions
     * @paramLabel segments
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    static newPlane(withDimensions: Swift.SIMD2<Swift.Float>, segments: Swift.SIMD2<Swift.UInt32>, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Generates a mesh in the shape of a regular 20-sided polyhedron with triangular faces.
     * @paramLabel withRadius
     * @paramLabel inwardNormals
     * @paramLabel geometryType
     * @paramLabel allocator
     */
    static newIcosahedron(withRadius: Swift.Float, inwardNormals: Swift.Bool, geometryType: ModelIO.MDLGeometryType, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Generates a mesh in the shape of a regular 20-sided polyhedron with triangular faces.
     * @paramLabel withRadius
     * @paramLabel inwardNormals
     * @paramLabel allocator
     */
    static newIcosahedron(withRadius: Swift.Float, inwardNormals: Swift.Bool, allocator: ModelIO.MDLMeshBufferAllocator): MDLMesh;
    /**
     * Creates a new mesh by subdividing the specified mesh.
     * @paramLabel _
     * @paramLabel submeshIndex
     * @paramLabel subdivisionLevels
     */
    static newSubdividedMesh(param1: ModelIO.MDLMesh, submeshIndex: Swift.Int, subdivisionLevels: Swift.Int): MDLMesh;
    /**
     * Calculates ambient occlusion (AO) information for the mesh and saves it in the mesh as a material property texture of the specified size.
     * @paramLabel withSize
     * @paramLabel raysPerSample
     * @paramLabel attenuationFactor
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     * @paramLabel materialPropertyNamed
     */
    generateAmbientOcclusionTexture(withSize: Swift.SIMD2<Swift.Int32>, raysPerSample: Swift.Int, attenuationFactor: Swift.Float, objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String, materialPropertyNamed: Swift.String): Swift.Bool;
    /**
     * Calculates ambient occlusion (AO) information for the mesh and saves it in the mesh as a material property texture of the specified size.
     * @paramLabel withQuality
     * @paramLabel attenuationFactor
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     * @paramLabel materialPropertyNamed
     */
    generateAmbientOcclusionTexture(withQuality: Swift.Float, attenuationFactor: Swift.Float, objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String, materialPropertyNamed: Swift.String): Swift.Bool;
    /**
     * Calculates ambient occlusion (AO) information for the mesh, using the specified number of rays per sample, and saves it in the mesh as a vertex color attribute.
     * @paramLabel withRaysPerSample
     * @paramLabel attenuationFactor
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     */
    generateAmbientOcclusionVertexColors(withRaysPerSample: Swift.Int, attenuationFactor: Swift.Float, objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String): Swift.Bool;
    /**
     * Calculates ambient occlusion (AO) information for the mesh, using the specified number of rays per sample, and saves it in the mesh as a vertex color attribute.
     * @paramLabel withQuality
     * @paramLabel attenuationFactor
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     */
    generateAmbientOcclusionVertexColors(withQuality: Swift.Float, attenuationFactor: Swift.Float, objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String): Swift.Bool;
    /**
     * Calculates static lighting information for the mesh and saves it in the mesh as a material property texture of the specified size.
     * @paramLabel withTextureSize
     * @paramLabel lightsToConsider
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     * @paramLabel materialPropertyNamed
     */
    generateLightMapTexture(withTextureSize: Swift.SIMD2<Swift.Int32>, lightsToConsider: ModelIO.MDLLight[], objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String, materialPropertyNamed: Swift.String): Swift.Bool;
    /**
     * Calculates static lighting information for the mesh and saves it in the mesh as a material property texture of the specified size.
     * @paramLabel withQuality
     * @paramLabel lightsToConsider
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     * @paramLabel materialPropertyNamed
     */
    generateLightMapTexture(withQuality: Swift.Float, lightsToConsider: ModelIO.MDLLight[], objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String, materialPropertyNamed: Swift.String): Swift.Bool;
    /**
     * Calculates static lighting information for the mesh and saves it in the mesh as a vertex color attribute.
     * @paramLabel toConsider
     * @paramLabel objectsToConsider
     * @paramLabel vertexAttributeNamed
     */
    generateLightMapVertexColorsWithLights(toConsider: ModelIO.MDLLight[], objectsToConsider: ModelIO.MDLObject[], vertexAttributeNamed: Swift.String): Swift.Bool;
}