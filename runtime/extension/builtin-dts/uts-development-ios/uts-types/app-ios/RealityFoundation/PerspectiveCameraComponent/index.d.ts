import * as RealityKit from 'RealityKit';
import * as Swift from 'Swift';

export class PerspectiveCameraComponent{
    near: Swift.Float
    far: Swift.Float
    fieldOfViewInDegrees: Swift.Float
    /**
     * @paramLabel near
     * @paramLabel far
     * @paramLabel fieldOfViewInDegrees
     */
    constructor(near: Swift.Float, far: Swift.Float, fieldOfViewInDegrees: Swift.Float);
}