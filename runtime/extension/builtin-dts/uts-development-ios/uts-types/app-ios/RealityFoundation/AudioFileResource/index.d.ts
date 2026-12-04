export * from "./LoadingStrategy"

import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class AudioFileResource extends RealityKit.AudioResource{
    loadingStrategy: RealityKit.AudioFileResource.LoadingStrategy
    shouldLoop: Swift.Bool
    /**
     * @paramLabel named
     * @paramLabel in
     * @paramLabel inputMode
     * @paramLabel loadingStrategy
     * @paramLabel shouldLoop
     */
    static load(named: Swift.String, _in: Foundation.Bundle, inputMode: RealityKit.AudioResource.InputMode, loadingStrategy: RealityKit.AudioFileResource.LoadingStrategy, shouldLoop: Swift.Bool): RealityKit.AudioFileResource;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     * @paramLabel inputMode
     * @paramLabel loadingStrategy
     * @paramLabel shouldLoop
     */
    static load(contentsOf: Foundation.URL, withName: Swift.String, inputMode: RealityKit.AudioResource.InputMode, loadingStrategy: RealityKit.AudioFileResource.LoadingStrategy, shouldLoop: Swift.Bool): RealityKit.AudioFileResource;
    /**
     * @paramLabel named
     * @paramLabel in
     * @paramLabel inputMode
     * @paramLabel loadingStrategy
     * @paramLabel shouldLoop
     */
    static loadAsync(named: Swift.String, _in: Foundation.Bundle, inputMode: RealityKit.AudioResource.InputMode, loadingStrategy: RealityKit.AudioFileResource.LoadingStrategy, shouldLoop: Swift.Bool): RealityKit.LoadRequest<RealityKit.AudioFileResource>;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     * @paramLabel inputMode
     * @paramLabel loadingStrategy
     * @paramLabel shouldLoop
     */
    static loadAsync(contentsOf: Foundation.URL, withName: Swift.String, inputMode: RealityKit.AudioResource.InputMode, loadingStrategy: RealityKit.AudioFileResource.LoadingStrategy, shouldLoop: Swift.Bool): RealityKit.LoadRequest<RealityKit.AudioFileResource>;
}