import * as ObjectiveC from 'ObjectiveC';
import * as Vision from 'Vision';

/**
 * A request that detects barcodes in an image.
 */
export class VNDetectBarcodesRequest extends Vision.VNImageBasedRequest{
    /**
     * The array of barcode symbologies that the request supports.
     */
    static supportedSymbologies: Vision.VNBarcodeSymbology[]
    /**
     * Returns the barcode symbologies that the request supports.
     */
    supportedSymbologies(): Vision.VNBarcodeSymbology[];
    /**
     * The barcode symbologies that the request detects in an image.
     */
    symbologies: Vision.VNBarcodeSymbology[]
    /**
     * The results of a barcode detection request.
     */
    results: Vision.VNBarcodeObservation[]
    constructor();
    /**
     * @paramLabel completionHandler
     */
    constructor(completionHandler: (param0: [Vision.VNRequest, Error])=> void);
}