import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class EnvironmentResource{
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static load(named: Swift.String, _in: Foundation.Bundle): RealityKit.EnvironmentResource;
    /**
     * @paramLabel named
     * @paramLabel in
     */
    static loadAsync(named: Swift.String, _in: Foundation.Bundle): RealityKit.LoadRequest<RealityKit.EnvironmentResource>;
}