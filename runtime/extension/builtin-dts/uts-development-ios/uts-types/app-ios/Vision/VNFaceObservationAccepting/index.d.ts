import * as Vision from 'Vision';

/**
 * An image analysis request that operates on face observations.
 */
export interface VNFaceObservationAccepting<VNFaceObservationAccepting> extends NSObjectProtocol{
    /**
     * An array of 
 objects to process as part of the request.
     */
    inputFaceObservations: Vision.VNFaceObservation[]
}