import * as AVFAudio from 'AVFAudio';

/**
 * A structure that represents two orthogonal vectors that describe the orientation of the listener in 3D space.
 */
export class AVAudio3DVectorOrientation{
    /**
     * Creates a 3D vector orientation instance using the forward and up vectors you specify.
     */
    constructor();
    /**
     * Creates a 3D vector orientation instance using the forward and up vectors you specify.
     * @paramLabel forward
     * @paramLabel up
     */
    constructor(forward: AVFAudio.AVAudio3DPoint, up: AVFAudio.AVAudio3DPoint);
}