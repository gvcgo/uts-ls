import * as CoreVideo from 'CoreVideo';

/**
 * A structure for describing YCbCr biplanar buffers.
 */
export class CVPlanarPixelBufferInfo_YCbCrBiPlanar{
    constructor();
    /**
     * @paramLabel componentInfoY
     * @paramLabel componentInfoCbCr
     */
    constructor(componentInfoY: CoreVideo.CVPlanarComponentInfo, componentInfoCbCr: CoreVideo.CVPlanarComponentInfo);
}