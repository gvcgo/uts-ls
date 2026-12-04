import * as ObjectiveC from 'ObjectiveC';
import * as OpenGLES from 'OpenGLES';
import * as Swift from 'Swift';

/**
 * An 
 object manages OpenGL ES resources associated with one or more 
 objects. It is created when an 
 object is initialized and disposed of when the last 
 object that references it is released. As an opaque object, there is no developer accessible API.
 */
export class EAGLSharegroup extends ObjectiveC.NSObject{
    debugLabel: Swift.String
    constructor();
}