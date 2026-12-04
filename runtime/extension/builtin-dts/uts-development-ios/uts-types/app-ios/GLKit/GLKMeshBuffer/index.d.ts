import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

export class GLKMeshBuffer extends ObjectiveC.NSObject{
    length: Swift.Int
    allocator: GLKit.GLKMeshBufferAllocator
    glBufferName: Swift.UInt32
    offset: Swift.Int
    type: ModelIO.MDLMeshBufferType
    zone(): ModelIO.MDLMeshBufferZone;
    constructor();
}