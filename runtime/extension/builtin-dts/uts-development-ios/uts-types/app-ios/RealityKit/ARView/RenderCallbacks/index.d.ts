import * as RealityKit from 'RealityKit';
import * as Metal from 'Metal';

export namespace ARView{
    /**
     * A container that holds the view’s render callbacks.
     */
    export class RenderCallbacks{
        prepareWithDevice: (param0: (Metal.MTLDevice))=> void
        postProcess: (param0: (RealityKit.ARView.PostProcessContext))=> void
        constructor();
    }
}