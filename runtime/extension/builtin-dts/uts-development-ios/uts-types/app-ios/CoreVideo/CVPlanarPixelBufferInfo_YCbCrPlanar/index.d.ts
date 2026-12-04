import * as CoreVideo from 'CoreVideo';

/**
 * A structure for describing YCbCr planar buffers.
 */
export class CVPlanarPixelBufferInfo_YCbCrPlanar{
    constructor();
    /**
     * @paramLabel componentInfoY
     * @paramLabel componentInfoCb
     * @paramLabel componentInfoCr
     */
    constructor(componentInfoY: CoreVideo.CVPlanarComponentInfo, componentInfoCb: CoreVideo.CVPlanarComponentInfo, componentInfoCr: CoreVideo.CVPlanarComponentInfo);
}