import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

export class GLKSubmesh extends ObjectiveC.NSObject{
    type: Swift.UInt32
    mode: Swift.UInt32
    elementCount: Swift.Int32
    elementBuffer: GLKit.GLKMeshBuffer
    mesh: GLKit.GLKMesh
    name: Swift.String
}